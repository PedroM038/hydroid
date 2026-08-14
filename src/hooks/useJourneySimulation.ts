import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { journeyEvents, journeyRoute } from '../data'

export function useJourneySimulation() {
  const [progress, setProgress] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const frameRef = useRef<number | null>(null)
  const previousTimeRef = useRef<number | null>(null)

  useEffect(() => {
    if (!isPlaying) {
      previousTimeRef.current = null
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
      return
    }

    const animate = (time: number) => {
      if (previousTimeRef.current === null) previousTimeRef.current = time
      const delta = time - previousTimeRef.current
      previousTimeRef.current = time
      setProgress((current) => {
        const next = Math.min(1, current + delta / (journeyRoute.simulation.durationSeconds * 1000))
        if (next >= 1) setIsPlaying(false)
        return next
      })
      frameRef.current = requestAnimationFrame(animate)
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }
  }, [isPlaying])

  const play = useCallback(() => {
    setProgress((current) => current >= 1 ? 0 : current)
    setIsPlaying(true)
  }, [])
  const pause = useCallback(() => setIsPlaying(false), [])
  const reset = useCallback(() => {
    setIsPlaying(false)
    setProgress(0)
  }, [])

  const revealedEventIds = useMemo(() => new Set(
    journeyRoute.simulation.checkpoints
      .filter((checkpoint) => checkpoint.progress <= progress + 0.001)
      .flatMap((checkpoint) => checkpoint.eventIds),
  ), [progress])

  const visibleEvents = journeyEvents.filter((event) => revealedEventIds.has(event.id))
  const distanceRemaining = Math.max(0, Math.round(journeyRoute.totalDistanceKm * (1 - progress)))
  const activePoint = [...journeyRoute.points].reverse().find((point) => point.progress <= progress + 0.001) ?? journeyRoute.points[0]
  const currentCustodian = progress < .04 ? 'Produtor Demo' : progress < 1 ? 'Transportadora Demo' : 'Terminal Beta'
  const status = progress === 0 ? 'Pronta para expedição' : progress < 1 ? 'Em transporte' : 'Recebida'
  const stage = progress === 0 ? 'Origem' : progress < .48 ? 'Trecho 1' : progress < .76 ? 'Hub Delta → costa' : progress < 1 ? 'Aproximação final' : 'Destino'

  return {
    progress,
    isPlaying,
    isComplete: progress >= 1,
    play,
    pause,
    reset,
    visibleEvents,
    distanceRemaining,
    activePoint,
    currentCustodian,
    status,
    stage,
  }
}
