import { memo, useState, useRef } from 'react';
import { BOOKING_TIERS, EVENT_TYPES, ORGANIZER_FAQ } from '../data/booking';
import { KasumiCloud, SeigaihaPattern, WaveOrnament } from './JapaneseMotifs';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

export default memo(function Booking({ lang, t, showToast }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0].value);
  const [targetDate, setTargetDate] = useState('');
  const [notes, setNotes] = useState('');
  const [botcheck, setBotcheck] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [deliveredRemote, setDeliveredRemote] = useState(false);
  const [openFaq, setOpenFaq] = useState(ORGANIZER_FAQ[0].id);
  const [expanded, setExpanded] = useState(false);

  const sectionRef = useRef(null);
  const nameInputRef = useRef(null);
  const isLiveConfigured = Boolean(WEB3FORMS_KEY || FORMSPREE_ENDPOINT);

  function selectTier(tierEventValue) {
    setEventType(tierEventValue);
    nameInputRef.current?.focus({ preventScroll: true });
  }

  function buildBrief() {
    const lines = [
      `[Nishinami Yosakoi — Booking Inquiry]`,
      `• Contact: ${name.trim()}`,
      `• Email: ${email.trim()}`,
      phone.trim() ? `• Phone/Zalo: ${phone.trim()}` : null,
      `• Event Type: ${eventType}`,
      `• Target Date: ${targetDate}`,
      notes.trim() ? `• Venue / Routine Notes: ${notes.trim()}` : null
    ].filter(Boolean);
    return lines.join('\n');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');

    if (botcheck) return;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !emailOk || !targetDate) {
      setErrorMsg(t.fm_err_req);
      return;
    }

    const brief = buildBrief();
    setSubmitting(true);
    setDeliveredRemote(false);

    try {
      if (WEB3FORMS_KEY) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `[Nishinami Booking] ${eventType} — ${targetDate} (${name.trim()})`,
            from_name: name.trim(),
            email: email.trim(),
            phone: phone.trim() || 'N/A',
            event_type: eventType,
            target_date: targetDate,
            message: notes.trim() || brief
          })
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Web3Forms submission failed');
        }
        setDeliveredRemote(true);
        showToast(t.fm_sent_ok);
      } else if (FORMSPREE_ENDPOINT) {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            phone: phone.trim(),
            eventType,
            targetDate,
            notes: notes.trim(),
            summary: brief
          })
        });
        if (!res.ok) {
          throw new Error('Formspree submission failed');
        }
        setDeliveredRemote(true);
        showToast(t.fm_sent_ok);
      } else {
        showToast(t.fm_local_ok);
      }
      setSummaryText(brief);
    } catch (err) {
      setSummaryText(brief);
      setErrorMsg(
        `${err.message}. You can still copy or email the generated brief directly below.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setName('');
    setEmail('');
    setPhone('');
    setEventType(EVENT_TYPES[0].value);
    setTargetDate('');
    setNotes('');
    setErrorMsg('');
    setSummaryText('');
    setDeliveredRemote(false);
  }

  async function handleCopy() {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      showToast(t.fm_copied);
    } catch {
      showToast(t.fm_copied);
    }
  }

  const mailtoHref = summaryText
    ? `mailto:nishinami.cva@gmail.com?subject=${encodeURIComponent(
        `[Nishinami Booking] ${eventType} - ${targetDate}`
      )}&body=${encodeURIComponent(summaryText)}`
    : 'mailto:nishinami.cva@gmail.com';

  return (
    <section
      className="sec-d sec-fit"
      id="booking"
      ref={sectionRef}
      data-expanded={expanded || Boolean(summaryText) ? 'true' : 'false'}
    >
      <SeigaihaPattern className="sec-seigaiha-tr" variant="dark" />
      <KasumiCloud className="sec-cloud-tl" variant="light" shape="suyari-c" />
      <KasumiCloud className="sec-cloud-br" variant="gold" shape="zuiun-billow" flip />

      <div className="c" style={{ position: 'relative', zIndex: 1 }}>
        <div className="tc sec-hd-compact">
          <span className="eye l">{t.bk_eye}</span>
          <h2 className="st">{t.bk_title}</h2>
          <WaveOrnament variant="dark" />
          <p className="ss" style={{ color: 'var(--tdm)' }}>
            {t.bk_sub}
          </p>
        </div>

        {/* Slim 4-pill Contact Bar */}
        <div className="cstrip">
          <a className="cbox" href="mailto:nishinami.cva@gmail.com">
            <small>{t.ct_email}</small>
            <strong>nishinami.cva@gmail.com</strong>
          </a>
          <a className="cbox" href="tel:+84946267599">
            <small>{t.ct_phone}</small>
            <strong>094 626 75 99</strong>
          </a>
          <a
            className="cbox"
            href="https://www.facebook.com/Nishinamiyosakoi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <small>Facebook</small>
            <strong>/Nishinamiyosakoi ↗</strong>
          </a>
          <a
            className="cbox"
            href="https://nishinami.wordpress.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <small>{t.ct_web}</small>
            <strong>nishinami.wordpress.com ↗</strong>
          </a>
        </div>

        {/* Viewport-Fitted 2-Column Bento: [Left: Booking Form] | [Right: Formats + FAQ with Fade-Out Show More] */}
        <div className="blow">
          <div className="cd fcard" id="bformCard">
            <h3 style={{ fontFamily: 'var(--fd)', margin: '0 0 0.2rem', fontSize: '1.08rem' }}>
              {t.fm_t}
            </h3>
            <p
              style={{
                fontSize: '0.79rem',
                color: 'var(--tdm)',
                margin: '0 0 0.75rem'
              }}
            >
              {isLiveConfigured ? t.fm_s_live : t.fm_s_local}
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <input
                type="checkbox"
                name="botcheck"
                checked={Boolean(botcheck)}
                onChange={(e) => setBotcheck(e.target.checked ? '1' : '')}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
              />
              <div className="fg">
                <div className="fgr">
                  <label htmlFor="bfName">{t.fm_name}</label>
                  <input
                    id="bfName"
                    ref={nameInputRef}
                    className="fc2"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="fgr">
                  <label htmlFor="bfEmail">{t.fm_email}</label>
                  <input
                    id="bfEmail"
                    className="fc2"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="fgr">
                  <label htmlFor="bfType">{t.fm_type}</label>
                  <select
                    id="bfType"
                    className="fc2"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                  >
                    {EVENT_TYPES.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="fgr">
                  <label htmlFor="bfDate">{t.fm_date}</label>
                  <input
                    id="bfDate"
                    className="fc2"
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    required
                  />
                </div>

                <div className="fgr">
                  <label htmlFor="bfPhone">{t.fm_phone}</label>
                  <input
                    id="bfPhone"
                    className="fc2"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div className="fgr">
                  <label htmlFor="bfNotes">{t.fm_notes}</label>
                  <input
                    id="bfNotes"
                    className="fc2"
                    type="text"
                    placeholder={t.fm_notes_ph}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>
              </div>

              <div
                style={{
                  marginTop: '0.75rem',
                  display: 'flex',
                  gap: '0.55rem',
                  flexWrap: 'wrap'
                }}
              >
                <button
                  type="submit"
                  className="btn btn-g btn-sm"
                  disabled={submitting}
                >
                  {submitting
                    ? t.fm_sending
                    : isLiveConfigured
                    ? t.fm_sub_live
                    : t.fm_sub_local}
                </button>
                <button
                  type="button"
                  className="btn btn-ol btn-sm"
                  onClick={handleReset}
                >
                  {t.fm_clr}
                </button>
              </div>
            </form>

            {errorMsg && <div className="ferr">{errorMsg}</div>}

            {summaryText && (
              <div className="fok">
                <strong style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--gold-l)' }}>
                  {deliveredRemote ? `✓ ${t.fm_sent_ok}` : t.fm_local_ok}
                </strong>
                <pre
                  style={{
                    whiteSpace: 'pre-wrap',
                    margin: '0 0 0.65rem',
                    padding: '0.6rem',
                    borderRadius: 8,
                    background: 'rgba(5, 11, 31, 0.7)',
                    fontSize: '0.78rem',
                    color: '#e2e8f0'
                  }}
                >
                  {summaryText}
                </pre>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-p btn-sm"
                    onClick={handleCopy}
                  >
                    {t.fm_copy}
                  </button>
                  <a href={mailtoHref} className="btn btn-ol btn-sm">
                    {t.fm_mailto}
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Selectable Format Tiers + Organizer FAQ with Fade-Out "Show More" */}
          <div className="cd fcard bk-side">
            <div className={`bk-side-inner ${!expanded ? 'is-collapsed' : ''}`}>
            <h3
              style={{
                fontFamily: 'var(--fd)',
                color: 'var(--gold-l)',
                margin: '0 0 0.65rem',
                fontSize: '1.06rem'
              }}
            >
              {t.faq_t}
            </h3>

            <div className="tiers-mini">
              {BOOKING_TIERS.map((tier) => {
                const isSelected = eventType === tier.eventValue;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    className={`tier-mini ${isSelected ? 'act' : ''}`}
                    onClick={() => selectTier(tier.eventValue)}
                  >
                    <div className="tier-mini-top">
                      <span className="gcat" style={{ margin: 0 }}>{tier.badge[lang]}</span>
                      <span className="tier-mini-pick">{isSelected ? '✓' : '→'}</span>
                    </div>
                    <strong>{tier.title[lang]}</strong>
                    {expanded ? (
                      <ul className="tier-mini-list">
                        {tier.items[lang].map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    ) : (
                      <small>{tier.items[lang][0]}</small>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="faq-list">
              {ORGANIZER_FAQ.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div key={item.id} className="faq-i">
                    <button
                      type="button"
                      className="faq-t"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                    >
                      <span>{item.q[lang]}</span>
                      <span style={{ color: 'var(--gold-l)', marginLeft: '0.5rem' }}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    <div
                      className="faq-c"
                      style={{ maxHeight: isOpen ? '220px' : '0px' }}
                    >
                      <p>{item.a[lang]}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            </div>
            {!expanded && (
              <div className="bk-fade">
                <button
                  type="button"
                  className="btn btn-g btn-sm gmore-btn"
                  onClick={() => setExpanded(true)}
                >
                  ✦ {t.bk_more}
                </button>
              </div>
            )}

            {expanded && (
              <div className="tc" style={{ marginTop: '0.85rem' }}>
                <button
                  type="button"
                  className="btn btn-ol btn-sm"
                  onClick={() => setExpanded(false)}
                >
                  {t.bk_less}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
});
