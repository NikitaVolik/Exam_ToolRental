import { useState } from "react";
import { api } from "./api.js";

export default function NewItemPage() {
  const [form, setForm] = useState({
    title: '',
    quantity: '',
    description: '',
    visit_date: ''
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  function change(event) {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()

    if (saving) return

    setSaving(true)
    setError('')
    setErrors({})
    setMessage('')
    
    try {
      const data = await api('/items', {
        method: 'POST',
        body: JSON.stringify({ ...form, quantity: Number(form.quantity) })
      })

      setForm({
        title: '',
        quantity: '',
        description: '',
        visit_date: ''
      })
      setMessage(`${data.message}. Номер: ${data.id}`)
    } catch (err) {
      setError(err.message)
      setErrors(err.fields || {})
    } finally {
      setSaving(false)
    }
  }

  if (message) {
    return (
      <section className="card stack">
        <h1>Заявка оформлена</h1>
        <p role="status">{message}</p>
        <button type="button" className="btn" onClick={() => window.location.assign("/account")}>Мои заявки</button>
      </section>
    )
  }

  return (
    <>
      <h1>Заявка на аренду</h1>
      <form className="card stack" onSubmit={submit} noValidate>
        <label className="field">
          <span>Оборудование</span>
          <select
            name="title"
            value={form.title}
            onChange={change}
            required
            disabled={saving}
          >
            <option value="" disabled hidden>Выберите оборудование</option>
            <option value="Дрель">Дрель</option>
            <option value="Циркулярная пила">Циркулярная пила</option>
            <option value="Мойка высокого давления">Мойка высокого давления</option>
            <option value="Строительный комплект">Строительный комплект</option>
          </select>
          {errors.title && (
            <small className="field-error">{errors.title}</small>
          )}
        </label>
        <label className="field">
          <span>Количество суток</span>
          <input
            type="number"
            name="quantity"
            value={form.quantity}
            onChange={change}
            required
            min="1"
            max="14"
            step="1"
            disabled={saving}
          />
          {errors.quantity && (
            <small className="field-error">{errors.quantity}</small>
          )}
        </label>
        <label className="field">
          <span>Описание</span>
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            required
            minLength={10}
            maxLength={300}
            disabled={saving}
          />
          {errors.description && (
            <small className="field-error">{errors.description}</small>
          )}
        </label>
        <label className="field">
          <span>Дата аренды</span>
          <input
            name="visit_date"
            value={form.visit_date}
            placeholder="ДД.ММ.ГГГГ"
            onChange={change}
            required
            maxLength={10}
            disabled={saving}
          />
          {errors.visit_date && (
            <small className="field-error">{errors.visit_date}</small>
          )}
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" disabled={saving}>
          {saving ? "Сохранение.." : "Добавить"}
        </button>
      </form>
    </>
  )
}