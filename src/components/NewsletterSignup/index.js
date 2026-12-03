import React, {useState} from 'react';
import styles from './styles.module.css';

const NEWSLETTER_USERNAME = 'herbertyang-blog';
const SUBSCRIBE_URL = `https://buttondown.com/api/emails/embed-subscribe/${NEWSLETTER_USERNAME}`;
const PRIVACY_URL = 'https://buttondown.com/legal/privacy';

/**
 * Newsletter signup for Herbert Yang's Blog.
 *
 * `variant="inline"` is the full block used at the top of the blog index and
 * after each article. `variant="compact"` is the smaller band used on the
 * landing and About pages.
 *
 * `source` identifies the placement in analytics and keeps input IDs unique
 * when more than one form appears on the same page.
 */
export default function NewsletterSignup({
  variant = 'inline',
  heading = 'Get new blog posts in your inbox',
  description = 'Occasional notes on life, work, and everything in between. No spam; unsubscribe anytime.',
  source = 'blog',
  className,
}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const inputId = `newsletter-email-${source.replace(/[^a-z0-9-]/gi, '-')}`;

  const handleSubmit = (event) => {
    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      event.preventDefault();
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitting(true);

    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'newsletter_signup_attempt', {
        newsletter: NEWSLETTER_USERNAME,
        placement: source,
      });
    }

    // The form opens Buttondown's confirmation page in a new tab, so the
    // button only needs a short loading state.
    window.setTimeout(() => setSubmitting(false), 2000);
  };

  return (
    <section className={[styles.signup, styles[variant], className].filter(Boolean).join(' ')}>
      <div className={styles.divider} />
      <div className={styles.container}>
        <h3 className={styles.heading}>{heading}</h3>
        <p className={styles.description}>{description}</p>

        <form action={SUBSCRIBE_URL} method="post" className={styles.form} target="_blank">
          <input type="hidden" name="tag" value="blog" />

          <label htmlFor={inputId} className={styles.label}>
            Email address
          </label>

          <div className={styles.row}>
            <input
              id={inputId}
              type="email"
              name="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError('');
              }}
              placeholder="Enter your email address"
              autoComplete="email"
              required
              className={styles.input}
            />
            <button type="submit" className={styles.button} disabled={submitting}>
              {submitting ? 'Subscribing…' : 'Subscribe'}
            </button>
          </div>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <p className={styles.privacy}>
            We respect your{' '}
            <a href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
              privacy
            </a>
            . Unsubscribe at any time.
          </p>
        </form>
      </div>
    </section>
  );
}
