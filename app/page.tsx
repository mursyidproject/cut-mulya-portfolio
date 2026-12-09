import {
  ArrowDownRight,
  ArrowUpRight,
  AtSign,
  Award,
  Download,
  FolderGit2,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { CertificateBookStack } from "@/components/CertificateBookStack";
import { CursorTrail } from "@/components/CursorTrail";
import { Navbar } from "@/components/Navbar";
import { PetalBurst } from "@/components/PetalBurst";
import { ProfileFrame } from "@/components/ProfileFrame";
import { PuzzleIntro } from "@/components/PuzzleIntro";
import { Reveal } from "@/components/Reveal";
import {
  CERTIFICATIONS,
  CONTACT,
  HARD_SKILLS,
  ORGANIZATION_EXPERIENCES,
  PROFILE,
  PROJECTS,
  SOFT_SKILLS,
  SUPPORTING_CERTIFICATES,
  WORK_EXPERIENCES,
} from "@/data/portfolio";

export default function HomePage() {
  const whatsappHref = `https://wa.me/${CONTACT.whatsappNumber}`;

  return (
    <div
      id="atas"
      className="relative min-h-screen overflow-x-clip bg-[#FAFAFA] text-[#1E293B]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_18%_10%,rgba(255,241,242,0.95),transparent_70%),radial-gradient(ellipse_52%_48%_at_85%_16%,rgba(254,243,199,0.72),transparent_72%)]"
      />

      <CursorTrail />
      <PuzzleIntro />
      <Navbar />
      <PetalBurst delaySec={1.05} />

      <main className="mx-auto max-w-5xl px-6">
        <section className="grid items-center gap-12 pt-14 pb-20 md:pt-20 md:pb-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#F3D5DE]/80 bg-gradient-to-r from-[#FFF1F2] via-[#FFFBEB] to-[#FEF3C7]/70 px-3.5 py-1.5 text-xs font-medium text-[#64748B]">
              <MapPin className="h-3.5 w-3.5 text-[#BE185D]" />
              <span>{PROFILE.location}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                /
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="animate-fade-up-delay-1 mt-5 text-3xl font-bold tracking-tight text-[#1E293B] sm:text-5xl sm:leading-[1.12]">
              {PROFILE.name}
            </h1>

            <p className="animate-fade-up-delay-1 mt-3 inline-block bg-gradient-to-r from-[#BE185D] via-[#D97706] to-[#B45309] bg-clip-text text-base font-semibold text-transparent sm:text-lg">
              {PROFILE.role}
            </p>

            <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-[15px] leading-7 text-[#64748B]">
              {PROFILE.bio}
            </p>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#karya"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#BE185D] via-[#C2410C] to-[#D97706] px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:brightness-105"
              >
                <span>Lihat Portofolio</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.cvSrc}
                download="CV-Cut-Mulya-Tarisa.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[#F1E8EA] bg-white px-5 py-3 text-sm font-medium text-[#1E293B] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F59E0B]/60 hover:bg-[#FFFBEB]/60 hover:text-[#BE185D]"
              >
                <Download className="h-4 w-4" />
                <span>Unduh CV</span>
              </a>
            </div>
          </div>

          <div className="animate-fade-up-delay-2 lg:col-span-5">
            <ProfileFrame src={PROFILE.photoSrc} alt={PROFILE.name} />
          </div>
        </section>

        <section
          id="tentang"
          className="scroll-mt-24 border-t border-[#F1E8EA] py-20"
        >
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="bg-gradient-to-r from-[#BE185D] to-[#D97706] bg-clip-text text-xs font-semibold tracking-wider text-transparent uppercase">
                  01 Tentang Saya
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1E293B]">
                  Latar belakang dan pendidikan
                </h2>
              </div>

              <div className="space-y-8 lg:col-span-8">
                <div className="space-y-4 text-[15px] leading-7 text-[#64748B]">
                  {PROFILE.aboutParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#F1E8EA] bg-gradient-to-br from-white via-white to-[#FFFBEB]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F59E0B]/45 hover:shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#BE185D]">
                      <GraduationCap className="h-4 w-4 text-[#D97706]" />
                      <span>Pendidikan Terakhir</span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-[#1E293B]">
                      {PROFILE.education.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[#64748B]">
                      {PROFILE.education.institution}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#1E293B]">
                      {PROFILE.education.graduationAndGpa}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#F1E8EA] bg-gradient-to-br from-white via-white to-[#FFF1F2]/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#BE185D]/35 hover:shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#BE185D]">
                      <Award className="h-4 w-4 text-[#D97706]" />
                      <span>Sertifikasi dan Pelatihan</span>
                    </div>
                    <ul className="mt-3 space-y-3">
                      {CERTIFICATIONS.map((cert) => (
                        <li key={cert.title} className="text-sm">
                          <p className="font-medium text-[#1E293B]">
                            {cert.title}
                          </p>
                          <p className="text-xs text-[#64748B]">
                            {cert.issuer}, {cert.year}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section
          id="pengalaman"
          className="scroll-mt-24 border-t border-[#F1E8EA] py-20"
        >
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="bg-gradient-to-r from-[#BE185D] to-[#D97706] bg-clip-text text-xs font-semibold tracking-wider text-transparent uppercase">
                  02 Pengalaman
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1E293B]">
                  Kerja, magang dan organisasi
                </h2>
                <p className="mt-3 text-sm leading-6 text-[#64748B]">
                  Rangkaian pengalaman administrasi, pengolahan data, operasional,
                  dan kepemimpinan organisasi.
                </p>
              </div>

              <div className="space-y-12 lg:col-span-8">
                <div>
                  <h3 className="mb-6 inline-block rounded-md bg-gradient-to-r from-[#FFF1F2] to-[#FEF3C7] px-3 py-1 text-xs font-semibold tracking-wide text-[#BE185D] uppercase">
                    Pengalaman Kerja dan Magang
                  </h3>
                  <ol className="relative space-y-8 border-l border-[#F3D5DE] pl-7">
                    {WORK_EXPERIENCES.map((exp, index) => (
                      <li
                        key={`${exp.organization}-${exp.period}`}
                        className="relative rounded-xl border border-[#F1E8EA] bg-gradient-to-br from-white via-white to-[#FFFBEB]/55 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F59E0B]/45 hover:shadow-xs"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-6 -left-[33px] h-2.5 w-2.5 rounded-full border-2 bg-[#FAFAFA] ${
                            index % 2 === 0
                              ? "border-[#BE185D]"
                              : "border-[#D97706]"
                          }`}
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-base font-semibold text-[#1E293B]">
                            {exp.role}
                          </h4>
                          <span className="rounded-full bg-[#FFFBEB] px-2.5 py-0.5 text-xs font-medium text-[#B45309]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-[#BE185D]">
                          {exp.organization}
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64748B]">
                          {exp.highlights.map((point) => (
                            <li key={point} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-[#BE185D] to-[#F59E0B]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="mb-6 inline-block rounded-md bg-gradient-to-r from-[#FEF3C7] to-[#FFF1F2] px-3 py-1 text-xs font-semibold tracking-wide text-[#B45309] uppercase">
                    Pengalaman Organisasi dan Kepemimpinan
                  </h3>
                  <ol className="relative space-y-8 border-l border-[#FDE68A] pl-7">
                    {ORGANIZATION_EXPERIENCES.map((exp, index) => (
                      <li
                        key={`${exp.organization}-${exp.period}`}
                        className="relative rounded-xl border border-[#F1E8EA] bg-gradient-to-br from-white via-white to-[#FFF1F2]/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#BE185D]/35 hover:shadow-xs"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute top-6 -left-[33px] h-2.5 w-2.5 rounded-full border-2 bg-[#FAFAFA] ${
                            index % 2 === 0
                              ? "border-[#D97706]"
                              : "border-[#BE185D]"
                          }`}
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="text-base font-semibold leading-snug text-[#1E293B]">
                            {exp.role}
                          </h4>
                          <span className="rounded-full bg-[#FFFBEB] px-2.5 py-0.5 text-xs font-medium text-[#B45309]">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#BE185D]">
                          {exp.organization}
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-6 text-[#64748B]">
                          {exp.highlights.map((point) => (
                            <li key={point} className="flex gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-gradient-to-r from-[#D97706] to-[#BE185D]"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section
          id="karya"
          className="scroll-mt-24 border-t border-[#F1E8EA] py-20"
        >
          <Reveal>
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="bg-gradient-to-r from-[#BE185D] to-[#D97706] bg-clip-text text-xs font-semibold tracking-wider text-transparent uppercase">
                  03 Portofolio
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1E293B]">
                  Karya dan proyek pilihan
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#64748B]">
                Kumpulan proyek pengembangan web, sistem pencatatan data, dan
                visualisasi animasi yang pernah dikerjakan.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <Reveal key={project.title} delay={index * 90}>
                <article className="group flex h-full flex-col justify-between rounded-xl border border-[#F1E8EA] bg-gradient-to-br from-white via-white to-[#FFFBEB]/65 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F59E0B]/55 hover:shadow-md">
                  <div>
                    <span className="inline-block rounded-md bg-gradient-to-r from-[#FFF1F2] to-[#FEF3C7] px-2.5 py-1 text-xs font-medium text-[#BE185D]">
                      {project.category}
                    </span>

                    <h3 className="mt-4 text-base font-semibold leading-snug text-[#1E293B]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-[#64748B]">
                      {project.description}
                    </p>

                    <p className="mt-4 border-l-2 border-[#FDE68A] pl-3 text-xs leading-5 text-[#1E293B]">
                      {project.impact}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#F1E8EA] pt-4">
                    <p className="text-xs text-[#64748B]">
                      {project.tools.join(" · ")}
                    </p>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#BE185D] transition-colors hover:text-[#D97706]"
                    >
                      <span>Lihat catatan proyek</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section
          id="keahlian"
          className="scroll-mt-24 border-t border-[#F1E8EA] py-20"
        >
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="bg-gradient-to-r from-[#BE185D] to-[#D97706] bg-clip-text text-xs font-semibold tracking-wider text-transparent uppercase">
                  04 Keahlian
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1E293B]">
                  Alat dan kebiasaan kerja
                </h2>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                <div className="rounded-xl border border-[#F1E8EA] bg-gradient-to-br from-white via-white to-[#FFF1F2]/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#BE185D]/35 hover:shadow-sm">
                  <h3 className="text-sm font-semibold text-[#1E293B]">
                    Hard Skills
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
                    {HARD_SKILLS.map((skill) => (
                      <li key={skill} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#BE185D] to-[#F59E0B]"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[#F1E8EA] bg-gradient-to-br from-white via-white to-[#FFFBEB]/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F59E0B]/50 hover:shadow-sm">
                  <h3 className="text-sm font-semibold text-[#1E293B]">
                    Soft Skills
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
                    {SOFT_SKILLS.map((skill) => (
                      <li key={skill} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#D97706] to-[#BE185D]"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* Berkas pendukung sertifikat pelatihan, kursus & kompetensi di bagian bawah */}
        <section
          id="sertifikat"
          className="scroll-mt-24 border-t border-[#F1E8EA] py-20"
        >
          <Reveal>
            <div className="space-y-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="bg-gradient-to-r from-[#BE185D] to-[#D97706] bg-clip-text text-xs font-semibold tracking-wider text-transparent uppercase">
                    05 Berkas Pendukung
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1E293B]">
                    Sertifikat pelatihan dan kursus
                  </h2>
                </div>
                <p className="max-w-md text-sm text-[#64748B]">
                  Ditampilkan berurutan dalam lembaran buku terbuka dengan
                  tumpukan halaman sesuai jumlah sertifikat yang tersedia.
                </p>
              </div>

              <CertificateBookStack certificates={SUPPORTING_CERTIFICATES} />
            </div>
          </Reveal>
        </section>

        <section
          id="kontak"
          className="scroll-mt-24 border-t border-[#F1E8EA] py-20"
        >
          <Reveal>
            <div className="rounded-2xl border border-[#F1E8EA] bg-gradient-to-br from-white via-[#FFFDF7] to-[#FFF1F2]/75 p-8 shadow-xs sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="bg-gradient-to-r from-[#BE185D] to-[#D97706] bg-clip-text text-xs font-semibold tracking-wider text-transparent uppercase">
                    06 Kontak
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1E293B]">
                    Diskusi posisi atau proyek
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#64748B]">
                    Kirim ringkasan kebutuhan, jadwal wawancara, atau contoh data
                    yang ingin dirapikan. Balasan paling cepat lewat WhatsApp
                    atau email.
                  </p>
                  <div className="mt-6">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#BE185D] via-[#C2410C] to-[#D97706] px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:brightness-105"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Chat WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="divide-y divide-[#F1E8EA] lg:col-span-6">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center justify-between py-3.5 text-sm transition-all duration-200 hover:translate-x-1 hover:text-[#BE185D]"
                  >
                    <span className="inline-flex items-center gap-3 text-[#64748B]">
                      <Mail className="h-4 w-4 text-[#BE185D]" />
                      Email
                    </span>
                    <span className="font-medium text-[#1E293B]">
                      {CONTACT.email}
                    </span>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-3.5 text-sm transition-all duration-200 hover:translate-x-1 hover:text-[#BE185D]"
                  >
                    <span className="inline-flex items-center gap-3 text-[#64748B]">
                      <MessageCircle className="h-4 w-4 text-[#D97706]" />
                      WhatsApp
                    </span>
                    <span className="font-medium text-[#1E293B]">
                      {CONTACT.whatsappDisplay}
                    </span>
                  </a>

                  <a
                    href={CONTACT.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-3.5 text-sm transition-all duration-200 hover:translate-x-1 hover:text-[#BE185D]"
                  >
                    <span className="inline-flex items-center gap-3 text-[#64748B]">
                      <FolderGit2 className="h-4 w-4 text-[#BE185D]" />
                      GitHub
                    </span>
                    <span className="font-medium text-[#1E293B]">
                      {CONTACT.githubHandle}
                    </span>
                  </a>

                  <a
                    href={CONTACT.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between py-3.5 text-sm transition-all duration-200 hover:translate-x-1 hover:text-[#BE185D]"
                  >
                    <span className="inline-flex items-center gap-3 text-[#64748B]">
                      <AtSign className="h-4 w-4 text-[#D97706]" />
                      Instagram
                    </span>
                    <span className="font-medium text-[#1E293B]">
                      {CONTACT.instagramHandle}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-[#F1E8EA] py-8">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-2 px-6 text-xs text-[#64748B] sm:flex-row">
          <span>{PROFILE.name}</span>
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-[#D97706]" />
            {PROFILE.location}
          </span>
        </div>
      </footer>
    </div>
  );
}