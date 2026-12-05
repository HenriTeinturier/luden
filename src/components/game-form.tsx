import { MediaFields } from './game-form/media-fields'
import { readPresentation, retainVisuals } from '../lib/game-visuals'
import { useNotification } from './notifications'
import { IdentityFields } from './game-form/identity-fields'
import { ExperienceFields } from './game-form/experience-fields'
import { PossessionFields } from './game-form/possession-fields'
import { useContext, useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { FormActionContext } from './form-action'
import { Link, useNavigate, useRouter } from '@tanstack/react-router'
import { ArrowLeft, Check, ImagePlus, Plus, Search, Sparkles, LoaderCircle } from 'lucide-react'
import { emptyGame, gameSchema, type GameInput } from '../lib/validation'
import type { Game } from '../lib/types'
import { deleteGameFn, saveGameFn, searchIgdbFn } from '../server/functions'
import { Confirm, PageHeading, useLibrary } from './ui'
import { metadataPlatformId } from '../lib/personal-platforms'
import { alternativePlatforms } from '../lib/wish-platforms'

type SearchResult = Extract<
  Awaited<ReturnType<typeof searchIgdbFn>>,
  { ok: true }
>['data']['results'][number]

export function GameForm({
  game,
  initialPlatformId,
  initialWish,
  onSaved,
  onDeleted,
  onCancel,
  onBusyChange,
}: {
  game?: Game
  initialPlatformId?: string
  initialWish?: Game
  onSaved?: () => void
  onDeleted?: () => void
  onCancel?: () => void
  onBusyChange?: (busy: boolean) => void
}) {
  const library = useLibrary()
  const notify = useNotification()
  const [data, setData] = useState<GameInput>(() => {
    const source = game ?? initialWish
    const gameData: GameInput = source
      ? {
          id: source.id,
          title: source.title,
          platformId: source.platformId,
          alternativePlatformIds: source.alternativePlatformIds,
          machineId: source.machineId,
          categoryId: source.categoryId,
          releaseYear: source.releaseYear,
          developer: source.developer,
          publisher: source.publisher,
          genres: source.genres,
          summary: source.summary,
          igdbId: source.igdbId,
          coverId: source.coverId,
          presentation: readPresentation(source.presentation),
          media: source.media.map(({ mediaId, category, position, caption, isPrimary }) => ({
            mediaId,
            category,
            position,
            caption,
            isPrimary,
          })),
          links: source.links.map(({ url, title, type, position }) => ({
            url,
            title,
            type,
            position,
          })),
          discover: source.discover,
          souvenir: source.souvenir,
          desire: source.desire,
          favorite: source.favorite,
          experience: source.experience
            ? {
                status: source.experience.status,
                rating: source.experience.rating,
                memory: source.experience.memory,
                period: source.experience.period,
              }
            : { ...emptyGame.experience },
          possessions: source.possessions.map((p) => ({
            id: p.id,
            format: p.format,
            state: p.state,
            store: p.store,
          })),
          collectionIds: source.entries.map((e) => e.collectionId),
        }
      : {
          ...structuredClone(emptyGame),
          platformId: library.platforms.some((p) => p.id === initialPlatformId)
            ? initialPlatformId!
            : '',
          experience: { ...emptyGame.experience, status: 'PLAYED' },
        }
    if (!initialWish) return gameData
    return {
      ...gameData,
      id: undefined,
      wishSourceId: initialWish.id,
      platformId: initialPlatformId!,
      alternativePlatformIds: alternativePlatforms(initialPlatformId!, [
        initialWish.platformId,
        ...initialWish.alternativePlatformIds,
      ]),
      machineId: null,
      experience: { ...emptyGame.experience },
      possessions: [],
      collectionIds: [],
      souvenir: false,
      favorite: false,
    }
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [uploading, setUploading] = useState(false)
  useEffect(() => {
    onBusyChange?.(busy || uploading)
    return () => onBusyChange?.(false)
  }, [busy, uploading, onBusyChange])
  const formId = useId()
  const setFormAction = useContext(FormActionContext)
  const saving = useRef(false)
  const errorRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    setFormAction({ formId, busy, uploading })
    return () => setFormAction(null)
  }, [setFormAction, formId, busy, uploading])
  useEffect(() => {
    if (error) errorRef.current?.focus()
  }, [error])
  const [query, setQuery] = useState(game?.title ?? initialWish?.title ?? '')
  const [searchPlatformId, setSearchPlatformId] = useState(data.platformId)
  const [searching, setSearching] = useState(false)
  const [results, setResults] = useState<SearchResult[] | null>(null)
  const [searchPage, setSearchPage] = useState(1)
  const [hasNextPage, setHasNextPage] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null)
  const router = useRouter()
  const navigate = useNavigate()
  const change = <K extends keyof GameInput>(key: K, value: GameInput[K]) =>
    setData((d) => {
      const next = { ...d, [key]: value }
      if (key === 'discover' && value === true) {
        next.experience = { ...d.experience, status: 'UNPLAYED' }
      }
      if (key === 'platformId') {
        const platformId = value as string
        const alternatives = d.alternativePlatformIds ?? []
        next.alternativePlatformIds = alternativePlatforms(
          platformId,
          alternatives.includes(platformId) && d.platformId
            ? [...alternatives, d.platformId]
            : alternatives,
        )
        next.machineId = null
      }
      if (key === 'media') {
        next.coverId =
          (value as NonNullable<GameInput['media']>).find((m) => m.isPrimary)?.mediaId ?? null
        next.presentation = retainVisuals(
          d.presentation,
          (value as NonNullable<GameInput['media']>).map((m) => m.mediaId),
        )
      }
      if (key === 'platformId' && selectedResult) {
        const selectedPlatform = library.platforms.find((p) => p.id === value)
        const igdbPlatform = selectedPlatform
          ? library.platforms.find((p) => p.id === metadataPlatformId(selectedPlatform))?.igdbId
          : undefined
        next.releaseYear =
          selectedResult.releases
            .filter((r) => r.platform === igdbPlatform)
            .sort((a, b) => (a.date ?? Infinity) - (b.date ?? Infinity))[0]?.y ?? null
      }
      return next
    })
  const experience = <K extends keyof GameInput['experience']>(
    key: K,
    value: GameInput['experience'][K],
  ) => setData((d) => ({ ...d, experience: { ...d.experience, [key]: value } }))
  async function search(page = 1) {
    if (searching || query.trim().length < 2) return
    setSearching(true)
    setSearchError('')
    try {
      const result = await searchIgdbFn({
        data: { query, platformId: searchPlatformId || undefined, page },
      })
      if (result.ok) {
        setResults(result.data.results)
        setSearchPage(result.data.page)
        setHasNextPage(result.data.hasNextPage)
      } else setSearchError(result.error)
    } catch {
      setSearchError('La recherche n’a pas abouti. Vous pouvez ajouter le jeu manuellement.')
    } finally {
      setSearching(false)
    }
  }
  function select(result: SearchResult) {
    setSelectedResult(result)
    setData((d) => ({
      ...d,
      platformId: d.platformId || result.suggestedPlatformId || '',
      alternativePlatformIds: alternativePlatforms(
        d.platformId || result.suggestedPlatformId || '',
        d.alternativePlatformIds,
      ),
      machineId: (d.platformId || result.suggestedPlatformId) === 'pc' ? d.machineId : null,
      title: result.title,
      summary: result.summary,
      releaseYear: result.releaseYear,
      developer: result.developer,
      publisher: result.publisher,
      genres: result.genres,
      igdbId: result.igdbId,
    }))
    setResults(null)
  }
  async function save(e: FormEvent) {
    e.preventDefault()
    if (saving.current || uploading) return
    setError('')
    const parsed = gameSchema.safeParse(data)
    if (!parsed.success) {
      setError(parsed.error.issues[0].message)
      return
    }
    saving.current = true
    setBusy(true)
    try {
      const result = await saveGameFn({ data: parsed.data })
      if (!result.ok) setError(result.error)
      else {
        // Finish refreshing loader data before navigating to the saved game/library.
        await router.invalidate({ sync: true })
        onSaved?.()
        if (game && !onSaved) {
          await navigate({ to: '/games/$gameId', params: { gameId: result.data.id }, search: true })
        } else if (!game) {
          await navigate({
            to: '/platforms/$platformId',
            params: { platformId: parsed.data.platformId },
            search: {
              sort: 'recent',
              scope: parsed.data.experience.status === 'UNPLAYED' ? 'all' : 'played',
            },
          })
        }
        notify(
          result.data.mediaWarning ??
            (game
              ? 'Les modifications du jeu sont enregistrées.'
              : 'Le jeu a été ajouté à votre bibliothèque.'),
        )
      }
    } catch {
      setError('Enregistrement impossible. Vos champs ont été conservés, vous pouvez réessayer.')
    } finally {
      saving.current = false
      setBusy(false)
    }
  }
  async function remove() {
    if (!game || saving.current || uploading) return
    saving.current = true
    setBusy(true)
    setError('')
    try {
      const result = await deleteGameFn({ data: game.id })
      if (!result.ok) throw new Error(result.error)
      await router.invalidate({ sync: true })
      if (onDeleted) onDeleted()
      else await navigate({ to: '/library' })
      notify(result.data.mediaWarning ?? 'Le jeu a été supprimé de votre bibliothèque.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'La suppression a échoué.')
    } finally {
      saving.current = false
      setBusy(false)
    }
  }
  return (
    <div className="page form-page">
      {game && onCancel ? (
        <button
          type="button"
          className="back-link text-link"
          onClick={onCancel}
          disabled={busy || uploading}
        >
          <ArrowLeft size={16} />
          Retour à la fiche
        </button>
      ) : (
        <Link to="/library" className="back-link">
          <ArrowLeft size={16} />
          Ma bibliothèque
        </Link>
      )}
      <PageHeading
        eyebrow={game ? 'VOTRE HISTOIRE ÉVOLUE' : 'UNE NOUVELLE PAGE'}
        title={game ? 'Un souvenir à préciser.' : 'Quel jeu vous accompagne ?'}
        description="Un titre et une plateforme suffisent. Le reste peut attendre."
      />
      <section className="import-panel">
        <div>
          <Sparkles size={19} />
          <strong>Compléter les informations du jeu</strong>
          <span>Rechercher une fiche sur IGDB</span>
        </div>
        <div className="import-search">
          <select
            aria-label="Plateforme pour la recherche"
            disabled={searching}
            value={searchPlatformId}
            onChange={(e) => {
              setSearchPlatformId(e.target.value)
              setResults(null)
              setSearchPage(1)
              setSearchError('')
              setSelectedResult(null)
            }}
          >
            <option value="">Toutes les plateformes</option>
            {library.platforms.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <input
            aria-label="Titre à rechercher sur IGDB"
            disabled={searching}
            placeholder="Zelda, Monkey Island, Half-Life…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setResults(null)
              setSearchPage(1)
              setSearchError('')
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                void search()
              }
            }}
          />
          <button
            className="button secondary"
            type="button"
            disabled={searching || query.trim().length < 2 || !library.config.igdbConfigured}
            onClick={() => void search()}
          >
            {searching ? <LoaderCircle size={17} className="spin" /> : <Search size={17} />}
            Rechercher
          </button>
        </div>
        <p className="field-hint">
          La recherche est indépendante de la plateforme de votre fiche. Vous pouvez chercher les
          informations d’une autre version sans changer votre plateforme préférée.
        </p>
        {!library.config.igdbConfigured && (
          <p className="field-hint">
            IGDB n’est pas configuré. L’ajout manuel ci-dessous est prêt à l’emploi.{' '}
            <Link to="/settings">Voir les paramètres</Link>
          </p>
        )}
        {searchError && (
          <p className="form-error" role="alert">
            {searchError}
          </p>
        )}
        {results && (
          <div className="igdb-results" aria-busy={searching}>
            {results.length ? (
              results.map((r) => (
                <button type="button" key={r.igdbId} disabled={searching} onClick={() => select(r)}>
                  {r.coverUrl ? (
                    <img src={r.coverUrl} alt="" referrerPolicy="no-referrer" />
                  ) : (
                    <ImagePlus size={22} />
                  )}
                  <span>
                    <strong>{r.title}</strong>
                    <small>
                      {r.releaseDate ?? r.releaseYear ?? 'Date inconnue'} ·{' '}
                      {r.platforms.map((p) => p.name).join(', ')}
                    </small>
                  </span>
                  <Plus size={17} />
                </button>
              ))
            ) : (
              <p>Aucun résultat. Essayez le titre original, ou complétez la fiche manuellement.</p>
            )}
          </div>
        )}
        {results && (results.length > 0 || searchPage > 1) && (
          <nav
            className="igdb-pagination"
            aria-label="Pages des résultats IGDB"
            aria-busy={searching}
          >
            <button
              type="button"
              className="button secondary"
              disabled={searching || searchPage === 1}
              onClick={() => void search(searchPage - 1)}
            >
              Précédente
            </button>
            <span role="status">
              {searching
                ? 'Chargement…'
                : `Page ${searchPage}${hasNextPage ? '' : ' · Fin des résultats'}`}
            </span>
            <button
              type="button"
              className="button secondary"
              disabled={searching || !hasNextPage}
              onClick={() => void search(searchPage + 1)}
            >
              Suivante
            </button>
          </nav>
        )}
        {results && results.length > 0 && !hasNextPage && !searching && searchPlatformId && (
          <p className="field-hint">
            Aucun autre résultat pour cette plateforme. Pour élargir la recherche, choisissez «
            Toutes les plateformes » : la plateforme de votre fiche sera conservée.
          </p>
        )}
        {selectedResult && (
          <p className="success-note">
            <Check size={15} /> Fiche préremplie. Vérifiez les informations de cette version avant
            d’enregistrer.
          </p>
        )}
      </section>
      <form id={formId} onSubmit={save} className="game-form">
        <div className="form-main">
          {initialWish && (
            <p className="success-note">
              Nouvelle version préremplie : vérifiez les informations et la boîte. À
              l’enregistrement, l’envie sera déplacée ici ; votre histoire sur{' '}
              {initialWish.platform.shortName} restera dans sa fiche.
            </p>
          )}
          <IdentityFields data={data} change={change} existingGame={game} />
          <ExperienceFields data={data} change={change} experience={experience} />
          <PossessionFields data={data} change={change} />
          <MediaFields data={data} change={change} onBusyChange={setUploading} />
        </div>
        <aside className="form-aside">
          <section className="cover-editor">
            <span className="eyebrow">VOTRE IMAGE PRINCIPALE</span>
            <div className="cover-upload-preview">
              {data.coverId ? (
                <img src={`/media/${data.coverId}`} alt="Jaquette sélectionnée" />
              ) : (
                <>
                  <ImagePlus size={40} strokeWidth={1} />
                  <p>
                    La bonne jaquette.
                    <br />
                    Le bon souvenir.
                  </p>
                </>
              )}
            </div>
            <p className="field-hint">
              Choisissez votre image principale avec l’étoile dans « Médias & liens ».
              {data.discover &&
                Boolean(data.alternativePlatformIds?.length) &&
                ' Cette image sera aussi utilisée dans les univers secondaires.'}
            </p>
          </section>
          <section className="desire-panel">
            <span className="eyebrow">LA PROCHAINE AVENTURE ?</span>
            <label className="check-inline">
              <input
                type="checkbox"
                checked={data.discover}
                onChange={(e) => change('discover', e.target.checked)}
              />
              Dans mes envies (jouer ou rejouer)
            </label>
            <label className="check-inline">
              <input
                type="checkbox"
                checked={data.souvenir ?? false}
                onChange={(e) => change('souvenir', e.target.checked)}
              />
              Souvenir
            </label>
            <p className="field-hint">
              Un jeu à garder en mémoire, même sans y avoir joué ni vouloir y jouer.
            </p>
            {data.discover && (
              <label>
                Mon envie /5
                <input
                  type="number"
                  min={0}
                  max={5}
                  step={0.5}
                  value={data.desire ?? ''}
                  onChange={(e) => change('desire', e.target.value ? Number(e.target.value) : null)}
                  placeholder="Facultative"
                />
              </label>
            )}
            <p>Une envie peut attendre. Votre bibliothèque n’est pas une liste de tâches.</p>
          </section>
        </aside>
        <div className="form-savebar">
          {error && (
            <p ref={errorRef} tabIndex={-1} className="form-error" role="alert">
              {error}
            </p>
          )}
          <span>Vos données restent dans votre bibliothèque.</span>
          {onCancel ? (
            <button
              type="button"
              className="button secondary"
              onClick={onCancel}
              disabled={busy || uploading}
            >
              Annuler
            </button>
          ) : (
            <Link to="/library" className="button secondary">
              Annuler
            </Link>
          )}
          <button type="submit" className="button" disabled={busy || uploading}>
            {busy ? <LoaderCircle className="spin" size={17} /> : <Check size={17} />}
            {busy
              ? 'Enregistrement…'
              : game
                ? 'Enregistrer les modifications'
                : 'Ajouter à mon histoire'}
          </button>
        </div>
      </form>
      {game && (
        <div className="detail-danger">
          <Confirm
            title={`Supprimer « ${game.title} » ?`}
            confirmLabel="Oui, supprimer ce jeu"
            description="La fiche, ses souvenirs, ses possessions et ses associations aux collections seront définitivement supprimés. Ses images locales et miniatures inutilisées seront également supprimées."
            onConfirm={() => void remove()}
          >
            <button
              type="button"
              className="text-link danger-text game-delete"
              disabled={busy || uploading}
            >
              Supprimer ce jeu
            </button>
          </Confirm>
        </div>
      )}
    </div>
  )
}
