'use client'

import { parseDate } from '@internationalized/date'
import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  DateInput,
  DatePicker,
  DateSegment,
  Dialog,
  FieldError,
  Group,
  Heading,
  I18nProvider,
  Label,
  Popover,
} from 'react-aria-components'
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import { labelCls } from '@/components/ui'

const calendarNavClass =
  'grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-500 disabled:cursor-default disabled:opacity-40'

type IncomeDatePickerProps = {
  value: string
  onChange: (date: string) => void
}

export function IncomeDatePicker({ value, onChange }: IncomeDatePickerProps) {
  return (
    <I18nProvider locale="th-TH-u-ca-gregory">
      <DatePicker
        value={value ? parseDate(value) : null}
        onChange={(date) => onChange(date?.toString() ?? '')}
        shouldForceLeadingZeros
        isRequired
      >
        <Label className={labelCls}>วันที่</Label>
        <Group className="flex min-h-[50px] items-center rounded-xl border border-slate-200 bg-white pl-4 pr-1.5 text-base text-slate-800 shadow-sm transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100 data-[invalid]:border-red-500">
          <DateInput className="flex min-w-0 flex-1 items-center tabular-nums">
            {(segment) => (
              <DateSegment
                segment={segment}
                className="rounded px-0.5 outline-none focus:bg-blue-100 focus:text-blue-900 data-[placeholder]:text-slate-500"
              />
            )}
          </DateInput>
          <Button
            aria-label="เปิดปฏิทิน"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg text-slate-500 transition hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-500 data-[pressed]:bg-blue-100 data-[pressed]:text-blue-700"
          >
            <CalendarIcon className="h-5 w-5" />
          </Button>
        </Group>
        <FieldError className="mt-1.5 text-sm text-red-700">กรุณาระบุวันที่ให้ครบ</FieldError>

        <Popover
          placement="bottom start"
          offset={8}
          className="z-50 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/15"
        >
          <Dialog className="outline-none">
            <Calendar aria-label="เลือกวันที่รายรับ">
              <header className="mb-2 flex items-center justify-between gap-2">
                <Button slot="previous" aria-label="เดือนก่อนหน้า" className={calendarNavClass}>
                  <ChevronLeftIcon className="h-4 w-4" />
                </Button>
                <Heading className="text-center text-sm font-semibold text-slate-900" />
                <Button slot="next" aria-label="เดือนถัดไป" className={calendarNavClass}>
                  <ChevronRightIcon className="h-4 w-4" />
                </Button>
              </header>
              <CalendarGrid className="w-full table-fixed border-separate border-spacing-y-1 text-sm">
                <CalendarGridHeader>
                  {(day) => <CalendarHeaderCell className="text-center text-xs font-medium text-slate-500">{day}</CalendarHeaderCell>}
                </CalendarGridHeader>
                <CalendarGridBody>
                  {(date) => (
                    <CalendarCell
                      date={date}
                      className="mx-auto grid h-8 w-8 cursor-pointer place-items-center rounded-lg text-slate-800 outline-none hover:bg-blue-50 focus-visible:ring-2 focus-visible:ring-blue-500 data-[outside-month]:invisible data-[today]:font-bold data-[selected]:bg-blue-600 data-[selected]:font-semibold data-[selected]:text-white data-[disabled]:cursor-default data-[disabled]:text-slate-400"
                    />
                  )}
                </CalendarGridBody>
              </CalendarGrid>
            </Calendar>
          </Dialog>
        </Popover>
      </DatePicker>
    </I18nProvider>
  )
}
