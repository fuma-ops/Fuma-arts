import React from 'react';
import { SUPPORT_EMAIL, FILE_FORMATS } from '../data/catalog';
import { useSeo } from '../lib/seo';

const UPDATED = 'December 2, 2026';

function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="max-w-3xl mx-auto px-4 pt-10 prose-sm">
      <h1 className="font-serif-display text-3xl md:text-4xl font-bold">{title}</h1>
      <div className="mt-6 space-y-4 text-stone-700 leading-relaxed [&_h2]:font-semibold [&_h2]:text-stone-900 [&_h2]:text-lg [&_h2]:mt-8 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </article>
  );
}

const Mail = () => <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

export function Faq() {
  useSeo('FAQ & Printing Guide', 'How digital wall art downloads work, which sizes are included and how to print them.', '/faq');
  return (
    <Page title="FAQ & printing guide">
      <h2>What do I receive?</h2>
      <p>
        A download link right after payment. Each print comes as a ZIP with 5 high-resolution JPG files, one per ratio, so it fits
        standard frames. Nothing physical is shipped.
      </p>
      <h2>Which sizes can I print?</h2>
      <ul>
        {FILE_FORMATS.map(f => (
          <li key={f.ratio}>
            <strong>{f.ratio}</strong>: {f.sizes}
          </li>
        ))}
      </ul>
      <p>Measure your frame first, then pick the file with the matching ratio. Small sizes are the sharpest; large sizes are meant to be seen from a normal viewing distance.</p>
      <h2>Where can I print?</h2>
      <p>
        At home on a good inkjet printer with matte photo paper (up to A4 / 8×10 in), at a local print or copy shop, or with an online
        printing service. For the best result, choose matte or fine-art paper.
      </p>
      <h2>Will colors look exactly like my screen?</h2>
      <p>Colors can vary slightly depending on your screen, printer, ink and paper. A test print at small size is a good idea.</p>
      <h2>How long is my download link valid?</h2>
      <p>30 days. Bookmark the download page. If it expires, email <Mail /> with your PayPal transaction ID.</p>
      <h2>Can I sell or share the files?</h2>
      <p>No. Purchases are for personal use only. See the <a href="/terms">terms of sale</a>.</p>
      <h2>How do I pay?</h2>
      <p>Through PayPal, with your PayPal account or a debit/credit card. Prices are in US dollars.</p>
      <h2>Contact</h2>
      <p>
        <Mail />
      </p>
    </Page>
  );
}

export function Terms() {
  useSeo('Terms of Sale', 'Terms of sale for digital wall art downloads from Wall Arts by Fuma.', '/terms');
  return (
    <Page title="Terms of sale">
      <p className="text-xs">Last updated: {UPDATED}</p>
      <h2>1. Seller</h2>
      <p>
        This store, Wall Arts by Fuma (wallarts.fumaops.com), sells digital artwork files. Contact: <Mail />.
      </p>
      <h2>2. Products</h2>
      <p>
        All products are digital files delivered by download. No physical item, print or frame is shipped. Product images and room
        mockups are illustrations; the file you receive is the artwork itself.
      </p>
      <h2>3. Prices and payment</h2>
      <p>
        Prices are shown in US dollars (USD). Payment is processed by PayPal. Your order is confirmed once PayPal confirms the payment.
        Any currency conversion or bank fees are set by PayPal or your bank.
      </p>
      <h2>4. Delivery</h2>
      <p>
        A download link is shown immediately after payment and stays valid for 30 days. If you cannot access your files, contact us
        and we will help.
      </p>
      <h2>5. Right of withdrawal</h2>
      <p>
        Because the files are made available immediately, by ticking the box at checkout you agree that delivery begins right away
        and you acknowledge that you lose any right of withdrawal once the download is available, where the law allows this.
      </p>
      <h2>6. License</h2>
      <p>
        You may print the files for your own personal, non-commercial use, as many times as you like. You may not resell, share,
        redistribute, or use the files (printed or digital) in products for sale. All artwork remains the property of Wall Arts by Fuma.
      </p>
      <h2>7. Liability</h2>
      <p>
        We are not responsible for printing results (paper, ink, printer settings, color differences between screens and prints).
        Nothing in these terms limits rights you have under mandatory consumer law.
      </p>
      <h2>8. Refunds</h2>
      <p>See our <a href="/refunds">refund policy</a>.</p>
    </Page>
  );
}

export function Refunds() {
  useSeo('Refund Policy', 'Refund policy for digital wall art downloads.', '/refunds');
  return (
    <Page title="Refund policy">
      <p className="text-xs">Last updated: {UPDATED}</p>
      <p>Because our products are digital files that are available immediately, sales are generally final.</p>
      <h2>We will fix it or refund you if:</h2>
      <ul>
        <li>a file is missing, corrupted or will not open;</li>
        <li>you were charged but did not receive a download link;</li>
        <li>you were charged twice for the same order.</li>
      </ul>
      <p>
        Email <Mail /> within 14 days of purchase with your PayPal transaction ID and a short description. We will first send a working
        file; if we cannot, we refund the payment through PayPal.
      </p>
      <h2>Not covered</h2>
      <ul>
        <li>change of mind after the files were made available;</li>
        <li>printing results (paper, ink, printer settings or color differences).</li>
      </ul>
    </Page>
  );
}

export function Privacy() {
  useSeo('Privacy Policy', 'How Wall Arts by Fuma handles your personal data.', '/privacy');
  return (
    <Page title="Privacy policy">
      <p className="text-xs">Last updated: {UPDATED}</p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Payment:</strong> handled entirely by PayPal. We never see or store your card details. PayPal shares with us your
          name, email address and order details so we can deliver and support your order. We keep an order record (order ID, date,
          items, amount, your name, email and country) in our private storage on Cloudflare.
        </li>
        <li>
          <strong>Your cart:</strong> stored only in your own browser (local storage), not on our servers.
        </li>
        <li>
          <strong>Technical logs:</strong> our host, Cloudflare, processes standard technical data (IP address, browser type) to serve
          the site securely.
        </li>
      </ul>
      <p>
        <strong>Analytics (only if you click “Accept”):</strong> Google Analytics measures visits, pages viewed and purchases so we can improve the shop.
        It sets cookies and is processed by Google. If you decline, no analytics script is loaded. To change your choice, clear this site’s data in your
        browser.
      </p>
      <p>We do not use advertising cookies, and we do not sell your data.</p>
      <h2>Why</h2>
      <p>To deliver your purchase, answer support requests, prevent fraud and meet accounting obligations.</p>
      <h2>How long</h2>
      <p>Order records are kept as long as required for accounting and tax purposes, then deleted.</p>
      <h2>Your rights</h2>
      <p>
        You can ask to access, correct or delete your personal data by emailing <Mail />.
      </p>
      <h2>Third parties</h2>
      <p>PayPal (payments) and Cloudflare (hosting) process data under their own privacy policies.</p>
    </Page>
  );
}
