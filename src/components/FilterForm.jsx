import { useState } from 'react'

const traitOptions = [
  { value: 'kahve', label: 'Kahve tutkunu', emoji: '☕' },
  { value: 'kitap', label: 'Kitap kurdu', emoji: '📚' },
  { value: 'doğa', label: 'Doğa sever', emoji: '🌿' },
  { value: 'sanat', label: 'Sanat meraklısı', emoji: '🎨' },
  { value: 'müzik', label: 'Müzik tutkunu', emoji: '🎶' },
  { value: 'gurme', label: 'Gurme', emoji: '🍓' },
  { value: 'seramik', label: 'El işi sever', emoji: '🏺' },
  { value: 'fotoğraf', label: 'Fotoğrafçı ruhlu', emoji: '📷' },
  { value: 'oyun', label: 'Oyun sever', emoji: '🎲' },
  { value: 'sakin', label: 'Sakinliği sever', emoji: '🕯️' },
  { value: 'macera', label: 'Maceracı', emoji: '⛺' },
  { value: 'minimalist', label: 'Sade ve zarif', emoji: '✳️' },
  { value: 'yaratıcı', label: 'Yaratıcı', emoji: '🪄' },
  { value: 'tatlı', label: 'Tatlı düşkünü', emoji: '🍰' },
  { value: 'birlikte', label: 'Birlikte vakit sever', emoji: '🫶' },
]

const loveLanguages = [
  ['words-of-affirmation', '💬 İçten sözler ve takdirle'],
  ['quality-time', '🕰️ Birlikte kaliteli zaman geçirerek'],
  ['acts-of-service', '🌿 Düşünceli ve ince davranışlarla'],
  ['receiving-gifts', '🎁 Özenle seçilmiş anlamlı detaylarla'],
  ['physical-touch', '🤍 Sıcak bir yakınlık ve temasla'],
]

const specialDays = [
  ['birthday', 'Doğum günü'],
  ['anniversary', 'Yıl dönümü'],
  ['valentines-day', 'Sevgililer Günü'],
  ['mothers-day', 'Anneler Günü'],
  ['fathers-day', 'Babalar Günü'],
  ['graduation', 'Mezuniyet'],
  ['new-job', 'Yeni iş'],
  ['new-home', 'Yeni ev'],
  ['just-because', 'İçimden geldi'],
]

const senderExpressions = [
  ['words', '✍️ Kelimelerle & mektuplarla'],
  ['humor', '🎭 İnce bir mizahla'],
  ['memories', '🕰️ Birlikte an biriktirerek'],
  ['details', '🌿 Sessiz ama kalıcı detaylarla'],
  ['handmade', '🎨 Kendi ellerimle üreterek'],
]

const initialForm = {
  age: '',
  gender: '',
  maritalStatus: '',
  specialDay: '',
  traits: [],
  narrative: '',
  loveLanguage: [],
  senderExpressions: [],
  senderNarrative: '',
  recipientName: '',
  saveProfile: false,
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
      {children}
    </label>
  )
}

function SelectField({ name, label, value, onChange, options, placeholder }) {
  return (
    <Field label={label}>
      <select className="form-input" name={name} value={value} onChange={onChange}>
        <option value="">{placeholder}</option>
        {options.map(([optionValue, optionLabel]) => (
          <option value={optionValue} key={optionValue}>{optionLabel}</option>
        ))}
      </select>
    </Field>
  )
}

export default function FilterForm({ onSubmit, onSaveProfile, initialProfile }) {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(() => {
    const profile = Object.fromEntries(
      Object.entries(initialProfile || {}).filter(([field]) => Object.hasOwn(initialForm, field) || field === 'id'),
    )
    const savedLoveLanguages = profile.loveLanguage
    const loveLanguage = Array.isArray(savedLoveLanguages)
      ? savedLoveLanguages
      : savedLoveLanguages
        ? [savedLoveLanguages]
        : []
    return { ...initialForm, ...profile, loveLanguage }
  })

  function updateField(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  function toggleTrait(trait) {
    setForm((current) => ({
      ...current,
      traits: current.traits.includes(trait)
        ? current.traits.filter((item) => item !== trait)
        : [...current.traits, trait],
    }))
  }

  function toggleSenderExpression(expression) {
    setForm((current) => ({
      ...current,
      senderExpressions: current.senderExpressions.includes(expression)
        ? current.senderExpressions.filter((item) => item !== expression)
        : [...current.senderExpressions, expression],
    }))
  }

  function toggleLoveLanguage(loveLanguage) {
    setForm((current) => {
      const selectedLanguages = Array.isArray(current.loveLanguage)
        ? current.loveLanguage
        : current.loveLanguage
          ? [current.loveLanguage]
          : []
      return {
        ...current,
        loveLanguage: selectedLanguages.includes(loveLanguage)
          ? selectedLanguages.filter((item) => item !== loveLanguage)
          : [...selectedLanguages, loveLanguage],
      }
    })
  }

  function submit(event) {
    event.preventDefault()
    onSubmit(form)
    if (form.saveProfile) onSaveProfile(form)
  }

  const steps = ['Temel bilgiler', 'Karakter & hobiler', 'Senden bir dokunuş']

  return (
    <form onSubmit={submit} className="rounded-[1.75rem] border border-line bg-white p-5 shadow-soft sm:p-7">
      <div className="mb-7 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-[0.16em] text-terracotta uppercase">Hediye pusulan</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
            {step === 2 ? 'Şimdi sıra sende' : 'Biraz onu anlatalım'}
          </h2>
        </div>
        <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-terracotta">0{step + 1} / 03</span>
      </div>

      <div className="mb-7 flex gap-2" aria-label="Form adımları">
        {steps.map((title, index) => (
          <div className="min-w-0 flex-1" key={title}>
            <div className={`mb-2 h-1 rounded-full ${index <= step ? 'bg-terracotta' : 'bg-line'}`} />
            <span className={`block truncate text-[10px] font-semibold sm:text-xs ${index === step ? 'text-ink' : 'text-muted'}`}>{title}</span>
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="space-y-5">
          <Field label="Kime hediye bakıyoruz?">
            <input
              className="form-input"
              name="recipientName"
              placeholder="İsmi (istersen boş bırak)"
              value={form.recipientName}
              onChange={updateField}
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Yaş">
              <input className="form-input" name="age" type="number" min="1" max="120" placeholder="Örn. 32" value={form.age} onChange={updateField} />
            </Field>
            <SelectField name="gender" label="Cinsiyet (isteğe bağlı)" value={form.gender} onChange={updateField} options={ [['woman', 'Kadın'], ['man', 'Erkek'], ['nonbinary', 'Non-binary'], ['unspecified', 'Belirtmek istemiyor']] } placeholder="Seçim yap" />
            <SelectField name="maritalStatus" label="İlişkiniz" value={form.maritalStatus} onChange={updateField} options={ [['partner', 'Partnerim'], ['family', 'Ailemden biri'], ['friend', 'Arkadaşım'], ['colleague', 'İş arkadaşım'], ['other', 'Diğer']] } placeholder="Seçim yap" />
            <SelectField name="specialDay" label="Hangi özel gün için?" value={form.specialDay} onChange={updateField} options={specialDays} placeholder="Özel gün seç (isteğe bağlı)" />
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <p className="mb-3 text-sm font-semibold text-ink">Ona en çok uyanları seç</p>
            <div className="flex flex-wrap gap-2">
              {traitOptions.map((trait) => {
                const active = form.traits.includes(trait.value)
                return (
                  <button
                    className={`trait-chip ${active ? 'trait-chip-active' : ''}`}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleTrait(trait.value)}
                    key={trait.value}
                  >
                    <span>{trait.emoji}</span>{trait.label}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="narrative-field rounded-2xl border p-4">
            <div className="mb-3 flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-lg shadow-sm" aria-hidden="true">✦</span>
              <div>
                <p className="text-sm font-bold text-ink">Onu kendi cümlelerinle anlat (Yapay Zeka Analizi)</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Nasıl biridir, nelerden hoşlanır, hangi küçük detaylar gözlerini parlatır? Sevdiği renkleri, ortak anılarınızı ya da aklındaki ipuçlarını serbestçe yaz; yapay zeka önerilere yansıtsın.
                </p>
              </div>
            </div>
            <textarea
              className="form-input min-h-28 resize-y border-white/80 bg-white/80"
              name="narrative"
              maxLength={500}
              aria-label="Onu kendi cümlelerinle anlat (Yapay Zeka Analizi)"
              placeholder="Örn: Sabah kahvesini sessizce içmeyi, yağmurlu havada yürümeyi ve toprak tonlarını sever. Geçen yaz yaptığımız sahil yürüyüşü hâlâ aklında."
              value={form.narrative}
              onChange={updateField}
            />
            <span className="mt-1 block text-right text-xs text-muted">{form.narrative.length}/500</span>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-ink">Sevildiğini en çok nasıl hisseder?</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Sevildiğini en çok nasıl hisseder?">
              {loveLanguages.map(([value, label]) => {
                const active = form.loveLanguage.includes(value)
                return (
                  <button
                    className={`trait-chip ${active ? 'trait-chip-active' : ''}`}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleLoveLanguage(value)}
                    key={value}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div className="narrative-field rounded-2xl border p-4">
            <div className="mb-3">
              <p className="text-sm font-bold text-ink">Senin dünyandan bir iz bırak (Yapay Zeka Analizi)</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                Nasıl birisin, ona olan hislerini nasıl anlatırsın ya da aranızda özel bir detay var mı? Hediyende el emeği, nostaljik ya da eğlenceli nasıl bir iz kalsın istersen serbestçe yaz; yapay zeka senin üslubunu analiz edip önerilere yansıtsın.
              </p>
            </div>
            <textarea
              className="form-input min-h-24 resize-y border-white/80 bg-white/80"
              name="senderNarrative"
              maxLength={500}
              aria-label="Senin dünyandan bir iz bırak (Yapay Zeka Analizi)"
              placeholder="Örn: Neşeli ve enerjik biriyim; sevgimi ince düşünceler ve samimi detaylarla göstermeyi severim. İkimizin de yağmurlu havalara olan düşkünlüğüne dokunan, sıcak ama el emeği hissi veren bir iz kalsın isterim..."
              value={form.senderNarrative}
              onChange={updateField}
            />
            <span className="mt-1 block text-right text-xs text-muted">{form.senderNarrative.length}/500</span>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-ink">Sen sevgini en çok nasıl ifade edersin?</p>
            <div className="flex flex-wrap gap-2">
              {senderExpressions.map(([value, label]) => {
                const active = form.senderExpressions.includes(value)
                return (
                  <button
                    className={`trait-chip ${active ? 'trait-chip-active' : ''}`}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleSenderExpression(value)}
                    key={value}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-cream p-4">
            <input className="mt-1 accent-terracotta" type="checkbox" name="saveProfile" checked={form.saveProfile} onChange={updateField} />
            <span>
              <span className="block text-sm font-semibold text-ink">Bu alıcı profilini kaydet</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">Bir dahaki özel günde bilgileri yeniden doldurmak zorunda kalma.</span>
            </span>
          </label>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
        {step > 0 ? (
          <button type="button" className="text-sm font-semibold text-muted transition hover:text-ink" onClick={() => setStep((current) => current - 1)}>
            ← Geri
          </button>
        ) : <span />}
        {step < 2 ? (
          <button type="button" className="button-primary" onClick={() => setStep((current) => current + 1)}>
            Devam et <span aria-hidden="true">→</span>
          </button>
        ) : (
          <button type="submit" className="button-primary">
            Bana fikir ver <span aria-hidden="true">✦</span>
          </button>
        )}
      </div>
    </form>
  )
}
