import { useLang } from '../context/LangContext'

/** Studio credit in the footer: "Dizajn i izrada sajta: BokaLab.me" */
export default function BokaLabSignature() {
  const { t } = useLang()
  return (
    <p className="text-white/60">
      {t.footer.designedBy}{' '}
      <a href="https://bokalab.me" target="_blank" rel="noopener" className="rounded font-semibold text-white/85 hover:text-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50">BokaLab.me</a>
    </p>
  )
}
