import DaftarProject from "@/components/DaftarProject";
import KaryaAnggota from "@/components/KaryaAnggota";
import MataIkutKursor from "@/components/MataIkutKursor";
import Monster from "@/components/Monster";
import PemutarLagu from "@/components/PemutarLagu";
import { bpm, daftarLagu } from "@/data/lagu";
import { foto, members } from "@/data/members";
import { projects } from "@/data/projects";

const github = "https://github.com/ANAK-AMBIS";

export default function Home() {
  const lagu = daftarLagu();

  return (
    <>
      <MataIkutKursor />
      <header className="hero doodle">
        <nav className="lebar nav" aria-label="Utama">
          <a className="merek" href="#">
            <img src="/logo.png" alt="" width="44" height="44" />
            Anak Ambis
          </a>
          <div>
            <a href="#project">Project</a>
            <a href="#anggota">Anggota</a>
            <a href={github}>GitHub</a>
          </div>
        </nav>
        <div className="lebar pembuka">
          <h1>Ambisnya bareng-bareng.</h1>
          <p>
            Kami sekelompok teman dari Lampung yang belajar dengan membangun project nyata.
            Semua yang sudah kami buat ada di sini.
          </p>
          <a className="tombol" href="#project">Lihat {projects.length} project</a>
        </div>
        <div className="gerombolan">
          {members.map((m) => <Monster key={m.github} {...m.monster} />)}
        </div>
      </header>

      <main>
        <div className="kertas doodle">
        <section className="lebar tujuan" aria-labelledby="judul-tujuan">
          <h2 id="judul-tujuan">Konsistensi lebih bernilai daripada ambisi sesaat.</h2>
          <div>
            <p>
              Ada project yang berawal dari tugas kuliah di ITERA, ada yang dari masalah sehari-hari,
              ada juga yang dari rasa penasaran.
            </p>
            <p>
              Tujuan kami sederhana: belajar lewat project nyata, membuat sesuatu yang benar-benar
              dipakai, dan tumbuh bareng dengan saling meninjau kode.
            </p>
          </div>
        </section>

        <section className="lebar bagian" id="project" aria-labelledby="judul-project">
          <h2 id="judul-project">Yang sudah kami buat</h2>
          <DaftarProject />
        </section>
        </div>

        <section className="anggota doodle" id="anggota" aria-labelledby="judul-anggota">
          <div className="lebar bagian">
            <h2 id="judul-anggota">Orang-orang di baliknya</h2>
            <p className="pengantar">{members.length} orang, {members.length} monster. Klik nama project untuk melihat hasil kerja mereka.</p>
            <ul className="members">
              {members.map((m) => (
                <li key={m.github} className={`member m-${m.monster.className}`}>
                  <div className="potret">
                    <Monster {...m.monster} />
                    <img src={foto(m.github, 400)} alt={`Foto profil ${m.panggilan}`} width="400" height="400" loading="lazy" />
                  </div>
                  <div className="biodata">
                    <h3>{m.nama}</h3>
                    <p className="peran">{m.peran ?? "Kontributor"}</p>
                    <KaryaAnggota
                      nama={m.panggilan}
                      karya={projects.filter((p) => p.tim.includes(m.github)).map(({ id, nama }) => ({ id, nama }))}
                    />
                    <div className="tautan">
                      <a href={`https://github.com/${m.github}`} aria-label={`GitHub ${m.panggilan}`}>GitHub</a>
                      {m.situs && <a href={m.situs} aria-label={`Situs ${m.panggilan}`}>Situs</a>}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="doodle">
        <div className="lebar">
          <p>Dari Lampung, untuk karya yang berdampak.</p>
          <a href={github}>github.com/ANAK-AMBIS</a>
        </div>
      </footer>
      {lagu.length > 0 && <PemutarLagu lagu={lagu} bpm={bpm} />}
    </>
  );
}
