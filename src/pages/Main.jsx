import { useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Icon } from '@gravity-ui/uikit'
import { Clock } from '@gravity-ui/icons'
import {
  currentUser,
  initialTodayStatus,
  initialHistoryList,
} from '../lib/mockData.js'
import { getCurrentLocationLabel } from '../lib/location.js'
import AbsenceRow from '../components/AbsenceRow.jsx'
import EmptyState from '../components/EmptyState.jsx'
import AttendanceSheet from '../components/AttendanceSheet.jsx'

function useGreeting() {
  return useMemo(() => {
    const hour = new Date().getHours()
    if (hour < 11) return 'Good Morning'
    if (hour < 15) return 'Good Afternoon'
    if (hour < 18) return 'Good Evening'
    return 'Good Night'
  }, [])
}

function formatShortDate(date) {
  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  return `${dd}/${mm}`
}

function formatFullDate(date) {
  const dd = String(date.getDate()).padStart(2, '0')
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const yyyy = date.getFullYear()
  return `${dd}/${mm}/${yyyy}`
}

export default function Main() {
  const greeting = useGreeting()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [locating, setLocating] = useState(false)

  // "Today" is a single status card driven by the same 4-color system
  // (approved / pending / rejected / alpha) used across the app. It
  // starts empty and only fills in once the user has acted on the
  // Attendance/Absence sheet — approved/rejected can also be pushed
  // here later by a reviewer action (e.g. an admin approving an izin),
  // which is why the component supports all 4 states, not just the
  // ones triggered directly below.
  const [todayStatus, setTodayStatus] = useState(initialTodayStatus)

  // "Absence" is a history of status: every izin/absence request the
  // user has submitted, newest first. Submitting a new request from
  // the sheet prepends it here as well as updating "Today".
  const [historyList, setHistoryList] = useState(initialHistoryList)

  // Shared by "Attendance" and "Photos": both mark the user present
  // today, using their real device location — matching the
  // "Present on DD/MM/YYYY / Location on City, Regency" card.
  async function recordPresence(successMessage) {
    setSheetOpen(false)
    setLocating(true)
    const toastId = toast.loading('Getting your location…')

    try {
      const location = await getCurrentLocationLabel()
      const now = new Date()
      setTodayStatus({
        status: 'approved',
        date: formatShortDate(now),
        title: `Present on ${formatFullDate(now)}`,
        subtitle: `Location on ${location}`,
      })
      toast.success(successMessage, { id: toastId })
    } catch (error) {
      toast.error(
        error.message || 'Could not get your location. Please enable location access and try again.',
        { id: toastId },
      )
    } finally {
      setLocating(false)
    }
  }

  function handlePickAttendance() {
    recordPresence('Attendance recorded.')
  }

  function handlePickPhotos() {
    recordPresence('Attendance recorded via photo.')
  }

  function handlePickAbsence() {
    window.location.href = '/absence/';
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-md px-5 pb-28 pt-8">
      <h1 className="text-xl font-bold text-neutral-900">
        {greeting}, {currentUser.name} <span aria-hidden>👋</span>
      </h1>

      <section className="mt-6">
        <h2 className="mb-2 text-sm font-medium text-neutral">Today</h2>
        {todayStatus ? (
          <AbsenceRow
            date={todayStatus.date}
            status={todayStatus.status}
            title={todayStatus.title}
            subtitle={todayStatus.subtitle}
          />
        ) : (
          <EmptyState label="No attendance status yet" />
        )}
      </section>

      <section className="mt-6">
        <h2 className="mb-2 text-sm font-medium text-neutral">Absence</h2>
        {historyList.length > 0 ? (
          <div className="flex flex-col gap-2">
            {historyList.map((item) => (
              <AbsenceRow key={item.id} {...item} />
            ))}
          </div>
        ) : (
          <EmptyState label="There is no absence list" />
        )}
      </section>

      <button
        type="button"
        onClick={() => setSheetOpen(true)}
        disabled={locating}
        className="fixed inset-x-0 bottom-6 z-30 mx-auto flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/30 transition active:scale-[0.97] disabled:opacity-60"
      >
        <Icon data={Clock} size={16} />
        {locating ? 'Locating…' : 'Attendance'}
      </button>

      <AttendanceSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onPickAttendance={handlePickAttendance}
        onPickAbsence={handlePickAbsence}
        onPickPhotos={handlePickPhotos}
      />
    </main>
  )
}
