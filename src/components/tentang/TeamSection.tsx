export default function TeamSection() {
  const team = [
    {
      name: "Ahmad Fauzi",
      role: "Founder & CEO",
      bio: "Visioner di balik Tinta Tutur yang percaya pada kekuatan cerita untuk mengubah persepsi masyarakat.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop",
    },
    {
      name: "Sari Dewi",
      role: "Head of Curation",
      bio: "Memastikan setiap produk yang masuk ke platform memiliki standar kualitas dan cerita yang autentik.",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop",
    },
    {
      name: "Reza Pratama",
      role: "Tech Lead",
      bio: "Membangun teknologi yang mudah diakses untuk menghubungkan pengrajin dengan pasar global.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&auto=format&fit=crop",
    },
    {
      name: "Anisa Rahman",
      role: "Community Manager",
      bio: "Menjalin hubungan langsung dengan pengrajin dan memastikan kisah mereka tersampaikan ke dunia.",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop",
    },
  ];

  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="text-center mb-14">
          <span className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-sage mb-3 block">
            Orang-Orang di Balik Layar
          </span>
          <h2 className="font-serif text-[2.4rem] font-bold tracking-[-0.02em] text-text-dark leading-[1.2]">
            Tim Kami
          </h2>
          <p className="text-[0.95rem] font-light text-text-mid leading-[1.75] max-w-[540px] mx-auto mt-3.5">
            Kami adalah sekelompok individu yang percaya bahwa teknologi dan empati dapat berjalan beriringan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-7">
          {team.map((member) => (
            <div
              key={member.name}
              className="text-center bg-cream px-5 py-8 pb-7 rounded-[24px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(92,61,46,0.1)]"
            >
              <img
                className="w-[100px] h-[100px] rounded-full object-cover mx-auto mb-[18px] border-[3px] border-cream-dark"
                src={member.img}
                alt={member.name}
              />
              <h3 className="font-serif text-[1.05rem] font-bold text-text-dark mb-1">
                {member.name}
              </h3>
              <p className="text-[0.78rem] font-medium text-sage tracking-[0.06em] uppercase mb-3">
                {member.role}
              </p>
              <p className="text-[0.82rem] font-light text-text-mid leading-[1.65]">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
