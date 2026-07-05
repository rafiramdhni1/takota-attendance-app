// Status keys map 1:1 to the 4 brand colors defined in src/index.css.
// This single mapping drives BOTH the "Today" status card and every row
// in the "Absence" history list, so a status always looks the same
// wherever it's shown.
//
// approved -> success (#00BC7D)  e.g. present today / izin diterima
// pending  -> warning (#F0B409)  e.g. izin awaiting verification
// rejected -> danger  (#FB2C36)  e.g. izin ditolak
// alpha    -> neutral (#737373)  e.g. absent, marked by the system

export const currentUser = {
  name: 'Ahnaf',
}

export const statusBadgeStyles = {
  approved: 'bg-success',
  pending: 'bg-warning',
  rejected: 'bg-danger',
  alpha: 'bg-neutral',
}

export const statusLabels = {
  approved: 'Izin (Telah Diterima)',
  pending: 'Izin (Pending)',
  rejected: 'Izin (Ditolak)',
  alpha: 'Alpha',
}

// "Today" starts empty until the user takes an action from the
// Attendance / Absence sheet. Main.jsx owns the live value; this is
// just the initial/default state ("No attendance status yet").
export const initialTodayStatus = null

// "Absence" is a history of status — every izin/absence request the
// user has ever submitted, oldest action last. New submissions are
// prepended to this list at runtime (see Main.jsx).
export const initialHistoryList = [
  {
    id: 'ab-1',
    date: '03/07',
    status: 'approved',
    title: 'Izin karena sedang sakit',
    subtitle: 'Verified by Wirawan Yogiyanto',
  },
  {
    id: 'ab-2',
    date: '02/07',
    status: 'rejected',
    title: 'Izin sedang ada acara',
    subtitle: 'Verified by Wirawan Yogiyanto',
  },
  {
    id: 'ab-3',
    date: '02/07',
    status: 'pending',
    title: 'Izin sedang ada acara keluarga',
    subtitle: 'Submitting an absence request',
  },
  {
    id: 'ab-4',
    date: '01/07',
    status: 'alpha',
    title: 'Absent on 01/07/2026',
    subtitle: 'By system',
  },
]
