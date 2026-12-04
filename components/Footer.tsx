import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";
import { FiDownload, FiMail } from "react-icons/fi";
import { contact } from "../data/profile";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 bg-foreground text-white">
      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-orange-400">
              Kontakt
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Porozmawiajmy o praktykach, pracy lub projekcie.
            </h2>
            <p className="mt-4 max-w-lg text-slate-300">
              Napisz do mnie mailowo lub przez LinkedIn — chętnie opowiem więcej o
              moich projektach i doświadczeniu.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${contact.email}`}
              className="group flex items-center gap-3 rounded-lg border border-white/15 px-4 py-3 transition-colors hover:border-orange-400 hover:bg-white/5"
            >
              <FiMail className="text-lg text-orange-400" />
              <span className="font-medium">{contact.email}</span>
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-white/15 px-4 py-3 transition-colors hover:border-orange-400 hover:bg-white/5"
            >
              <FaLinkedin className="text-lg text-orange-400" />
              <span className="font-medium">linkedin.com/in/kacperzboch</span>
            </a>
            <a
              href={contact.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-lg border border-white/15 px-4 py-3 transition-colors hover:border-orange-400 hover:bg-white/5"
            >
              <FiDownload className="text-lg text-orange-400" />
              <span className="font-medium">Pobierz CV (PDF)</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {contact.name}</p>
          <div className="flex gap-5">
            <Link href="/portfolio" className="hover:text-white">
              Portfolio
            </Link>
            <Link href="/certyfikaty" className="hover:text-white">
              Certyfikaty
            </Link>
            <Link href="/aktualnosci" className="hover:text-white">
              Aktualności
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
