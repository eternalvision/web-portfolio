import { useMemo, useState } from 'react'
import { useController, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Loader2, AlertTriangle, RotateCcw } from 'lucide-react'
import { useTranslation } from 'next-i18next/pages'
import { getConfig } from '@lib/config'
import { createContactSchema, type ContactInput } from '@lib/validations'
import { Select } from '@ui/Select/Select'

type Status = 'idle' | 'submitting' | 'success' | 'error'

// A <label> for native inputs; a <div> with an id for the custom select, which the label
// element would otherwise toggle on every click inside its list.
const Field = ({
  label,
  hint,
  error,
  labelId,
  children,
}: {
  label: string
  hint?: string
  error?: string
  labelId?: string
  children: React.ReactNode
}) => {
  const Wrapper = labelId ? 'div' : 'label'
  return (
    <Wrapper className="block">
      <div className="mb-1.5 flex items-center justify-between">
        <span
          id={labelId}
          onClick={
            labelId
              ? () => document.querySelector<HTMLElement>(`[aria-labelledby="${labelId}"]`)?.focus()
              : undefined
          }
          className="mono text-[0.66rem] uppercase tracking-[0.16em] text-ink-3"
        >
          {label}
        </span>
        {hint && <span className="mono text-[0.6rem] text-ink-4">{hint}</span>}
      </div>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="mt-1.5 text-xs text-danger/90"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </Wrapper>
  )
}

export const ContactForm = () => {
  const { t } = useTranslation('common')
  const [status, setStatus] = useState<Status>('idle')
  const [serverError, setServerError] = useState('')
  const [draft, setDraft] = useState('')

  const opportunityTypes = t('form.opportunityTypes', { returnObjects: true }) as {
    value: string
    label: string
  }[]

  const schema = useMemo(
    () =>
      createContactSchema({
        name: t('form.errors.name'),
        email: t('form.errors.email'),
        emailRequired: t('form.errors.emailRequired'),
        opportunity: t('form.errors.opportunity'),
        message: t('form.errors.message'),
      }),
    [t],
  )

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(schema),
    defaultValues: { opportunity: 'contract', website: '' },
    mode: 'onBlur',
  })

  const { field: opportunityField } = useController({ name: 'opportunity', control })

  const onSubmit = async (values: ContactInput) => {
    setStatus('submitting')
    setServerError('')
    setDraft('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string }
      if (!res.ok || !data.ok) {
        if (data.code === 'email_draft') {
          const opportunity = opportunityTypes.find(
            (type) => type.value === values.opportunity,
          )?.label
          const subject = encodeURIComponent(opportunity ?? t('nav.contact'))
          const body = encodeURIComponent(
            [values.name, values.email, values.company, '', values.message].join('\r\n'),
          )
          setDraft(`mailto:${getConfig().email}?subject=${subject}&body=${body}`)
          setStatus('idle')
          return
        }
        setServerError(t('form.errors.generic'))
        setStatus('error')
        return
      }
      setStatus('success')
      reset()
    } catch {
      setServerError(t('form.errors.network'))
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex h-full min-h-[26rem] flex-col items-center justify-center p-8 text-center"
      >
        <span className="grid h-14 w-14 place-items-center rounded-2xl border border-mint/30 bg-mint/10 text-mint">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-6 text-xl font-medium text-ink">{t('form.sentTitle')}</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-2">{t('form.sentBody')}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm text-ink-2 transition-colors hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t('form.sendAnother')}
        </button>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t('form.name')} error={errors.name?.message}>
          <input
            {...register('name')}
            aria-invalid={Boolean(errors.name)}
            type="text"
            autoComplete="name"
            placeholder={t('form.namePlaceholder')}
            className="input"
          />
        </Field>
        <Field label={t('form.email')} error={errors.email?.message}>
          <input
            {...register('email')}
            aria-invalid={Boolean(errors.email)}
            type="email"
            autoComplete="email"
            placeholder={t('form.emailPlaceholder')}
            className="input"
          />
        </Field>
        <Field
          label={t('form.company')}
          hint={t('form.companyHint')}
          error={errors.company?.message}
        >
          <input
            {...register('company')}
            aria-invalid={Boolean(errors.company)}
            type="text"
            autoComplete="organization"
            placeholder={t('form.companyPlaceholder')}
            className="input"
          />
        </Field>
        <Field
          label={t('form.opportunity')}
          error={errors.opportunity?.message}
          labelId="contact-opportunity-label"
        >
          <Select
            name={opportunityField.name}
            value={opportunityField.value}
            options={opportunityTypes}
            onChange={opportunityField.onChange}
            onBlur={opportunityField.onBlur}
            invalid={Boolean(errors.opportunity)}
            ariaLabelledBy="contact-opportunity-label"
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label={t('form.message')} error={errors.message?.message}>
          <textarea
            {...register('message')}
            aria-invalid={Boolean(errors.message)}
            rows={5}
            placeholder={t('form.messagePlaceholder')}
            className="input resize-none"
          />
        </Field>
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px]">
        <label>
          Do not fill this out
          <input {...register('website')} type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {draft && (
        <p role="status" className="mt-4 text-sm text-ink-2">
          {t('form.draftNotice')}{' '}
          <a className="link-underline text-ink" href={draft}>
            {t('form.openDraft')}
          </a>
        </p>
      )}
      <AnimatePresence>
        {status === 'error' && serverError && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 flex items-start gap-2.5 rounded-xl border border-danger-strong/25 bg-danger-strong/10 px-4 py-3 text-sm text-danger-soft"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{serverError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="mono text-[0.68rem] leading-relaxed text-ink-4">{t('form.note')}</p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-bg transition-all active:scale-[0.98] disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {t('form.sending')}
            </>
          ) : (
            <>
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-ink/60 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
              {t('form.send')}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}
ContactForm.displayName = 'ContactForm'
