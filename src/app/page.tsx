import { ClassFinder } from "@/components/class-finder";
import { Arc, Beams, Blinds, Letters, Orbits, Title } from "@/components/fx";
import { Hero } from "@/components/hero";
import { Hold } from "@/components/hold";
import { Nav } from "@/components/nav";
import { Photo, type PhotoName } from "@/components/photo";
import { Recommend } from "@/components/recommend";
import { Reel } from "@/components/reel";
import { Shot } from "@/components/shot";
import { Steps } from "@/components/steps";
import { classes, contact, qualifications, seminars, timetableYear, wa } from "@/data/content";

const life: { photo: PhotoName; title: string; alt: string; cls: string; d: number }[] = [
  { photo: "maldives-chair", title: "Maldives, doing nothing", alt: "Samitha relaxing in a chair on a balcony above a turquoise lagoon", cls: "lg:col-span-5", d: 20 },
  { photo: "car", title: "Hard work, enjoyed", alt: "Samitha in a white shirt leaning on the bonnet of a white car", cls: "lg:col-span-4 lg:mt-40", d: 45 },
  { photo: "universal", title: "Universal Studios", alt: "Samitha in front of the Universal Studios globe", cls: "lg:col-span-3 lg:mt-12", d: 30 },
  { photo: "cockpit", title: "Best seat on the plane", alt: "Samitha sitting in an aircraft cockpit", cls: "lg:col-span-4", d: 45 },
  { photo: "maldives-sea", title: "The view that week", alt: "A Maldives beach and lagoon seen from above", cls: "lg:col-span-5 lg:mt-24", d: 20 },
  { photo: "hills", title: "Cool air, warm hoodie", alt: "Samitha in a brown hoodie beside a lake with hills behind", cls: "lg:col-span-3 lg:mt-0", d: 35 },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />

        {/* PROFILE: the working behind the answer */}
        <section id="profile" className="on-paper relative bg-paper pt-24 lg:pt-36">
          <Arc color="var(--color-paper)" />
          <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Title>Show your working</Title>
              <div className="mt-8 max-w-[34rem] space-y-5 text-lg">
                <p>
                  It is what every maths teacher asks for. This is his. Samitha is from Kadawatha, studied business at
                  the University of Colombo, and now owns and teaches at Maxicon Institute in Kiribathgoda.
                </p>
                <p>
                  His students are in grades 6 to 11, on the road to the O/L exam. They learn in Sinhala or English, in
                  the classroom or online.
                </p>
              </div>
            </div>
            <dl className="self-end" data-r>
              {qualifications.map((q, i) => (
                <div key={q.title} className="row flex flex-wrap items-baseline justify-between gap-x-6 border-b-2 border-line py-4" style={{ "--i": i } as React.CSSProperties}>
                  <dt className="h-md">{q.title}</dt>
                  {q.from && <dd className="text-mute">{q.from}</dd>}
                </div>
              ))}
            </dl>
          </div>
          <div className="open mt-20 overflow-clip lg:mt-28">
            <Photo
              name="whiteboard"
              vw="100vw"
              alt="Samitha pointing at an equation on a whiteboard while teaching with a microphone"
              className="h-[60svh] w-full object-cover object-[30%_30%] lg:h-[92svh]"
            />
          </div>
        </section>

        {/* TWO TEAMS */}
        <section className="on-paper bg-paper py-24 lg:py-36">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
            <figure>
              <Blinds name="online-accounting"
                vw="(min-width: 1024px) 40vw, 100vw"
                alt="Samitha in a dark suit at an OnlineAccounting.lk prize winners awards ceremony"
                />
            </figure>
            <div>
              <Title>One teacher, two teams</Title>
              <h3 className="h-md mt-12">Maxicon Institute, Kiribathgoda</h3>
              <p className="mt-2 max-w-[34rem] text-lg">
                Owner and mathematics teacher. Weekly classes and the road to the final seminar start here.
              </p>
              <a className="link mt-2 inline-block py-2" href={contact.maxicon}>
                Maxicon on Facebook
              </a>
              <h3 className="h-md mt-9">OnlineAccounting.lk</h3>
              <p className="mt-2 max-w-[34rem] text-lg">Member of the organisation.</p>
            </div>
          </div>
        </section>

        {/* HOLD: numbers become an answer */}
        <section className="graph relative bg-ink py-24 text-white lg:py-28">
          <Arc color="var(--color-ink)" />
          <Hold />
        </section>

        {/* CLASSES */}
        <section id="classes" className="graph overflow-x-clip bg-ink py-24 text-white lg:py-36">
          <div className="wrap">
            <Title className="mb-14 lg:mb-20">Find your class</Title>
            <ClassFinder />
            <div className="mt-24 lg:mt-32">
              <h3 className="h-md mb-5">{timetableYear} timetable, Maxicon Kiribathgoda</h3>
              <table className="w-full text-left">
                <thead className="text-mist">
                  <tr>
                    <th scope="col" className="py-2 font-normal">Day</th>
                    <th scope="col" className="font-normal">Time</th>
                    <th scope="col" className="font-normal">Class</th>
                  </tr>
                </thead>
                <tbody data-r className="num text-[clamp(1.1rem,2.6vw,2rem)] leading-tight">
                  {classes.map((c, i) => (
                    <tr key={c.day + c.time} className="row border-t border-mist/30" style={{ "--i": i } as React.CSSProperties}>
                      <td className="py-4 pr-3">{c.day}</td>
                      <td className="whitespace-nowrap pr-3">{c.time}</td>
                      <td>
                        Grade {c.grade}, {c.medium}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-6 text-mist">
                Grades 6 to 9 and online classes:{" "}
                <a
                  className="link text-white"
                  href={wa("Hello Sir, please send me the class times for grades 6 to 9 and online classes.")}
                >
                  ask for the times on WhatsApp
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* JOINING: the ball draws the way */}
        <section id="joining" className="on-paper relative overflow-x-clip bg-paper pt-20 lg:pt-28">
          <Arc color="var(--color-paper)" />
          <div className="wrap">
            <Title className="text-center">From hello to exam day</Title>
            <Steps />
          </div>
        </section>

        {/* SEMINARS */}
        <section id="seminars" className="on-paper bg-paper pb-[9vw]">
          <Reel
            heading={
              <div className="grid items-end gap-5 lg:grid-cols-[auto_26rem] lg:justify-between">
                <Title>Full house</Title>
                <p className="text-lg">
                  Final seminars, special paper series and the last day of class. The big days before the O/L exam.
                </p>
              </div>
            }
          >
            {seminars.map((s) => (
              <li key={s.photo} className="reel-item w-[82vw] lg:w-[min(52vw,78svh)]">
                <div className="reel-frame overflow-clip">
                  <Photo name={s.photo} alt={s.alt} vw="(min-width: 1024px) 60vw, 82vw" className="aspect-[3/2] w-full object-cover" />
                </div>
                <p className="h-md mt-4">{s.title}</p>
                <p className="text-mute">{s.meta}</p>
              </li>
            ))}
          </Reel>
        </section>

        {/* CRICKET */}
        <section id="cricket" className="graph relative bg-ink py-24 text-white lg:py-36">
          <Beams />
          <Arc color="var(--color-ink)" />
          <div className="wrap relative">
            <div className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
              <Title>Same curve, different ground</Title>
              <p className="max-w-[34rem] text-lg text-mist">
                Off the whiteboard, Samitha plays cricket. Every lofted shot is a quadratic graph. Choose your numbers
                and clear the rope.
              </p>
            </div>
            <div className="mt-12">
              <Shot />
            </div>
            <figure className="mt-20 lg:mt-28">
              <Blinds name="bat"
                vw="100vw"
                alt="Samitha and a student holding a cricket bat covered in handwriting"
                img="w-full lg:aspect-[2/1] lg:object-cover lg:object-top" cover="var(--color-ink)" />
              <figcaption className="mt-3 text-mist">Last day of class, and a bat covered in writing</figcaption>
            </figure>
          </div>
        </section>

        {/* GIVING: one full yellow block */}
        <section id="giving" className="on-paper relative bg-sun py-24 lg:py-36">
          <Arc color="var(--color-sun)" />
          <div className="wrap">
            <div className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
              <Title>Carry the one</Title>
              <p className="max-w-[34rem] text-lg">
                In addition, you carry one over to help the next column. Outside class, Samitha volunteers with the
                Maxicon team, taking donation packs to families and children.
              </p>
            </div>
            {/* Column widths follow the photo shapes, so all three stand at one height. */}
            <div className="mt-14 grid grid-cols-2 items-start gap-4 lg:mt-20 lg:grid-cols-[1.5fr_.667fr_.667fr] lg:gap-6">
              <Blinds name="give-village"
                vw="(min-width: 1024px) 50vw, 100vw"
                alt="Volunteers and village families gathered for a group photo outdoors"
                className="max-lg:col-span-2" cover="var(--color-sun)" />
              <Blinds name="give-truck" vw="(min-width: 1024px) 24vw, 50vw" alt="Samitha standing in a pickup truck holding donation packs" cover="var(--color-sun)" />
              <Blinds name="give-speech" vw="(min-width: 1024px) 24vw, 50vw" alt="Samitha speaking into a microphone under trees at a Maxicon event" cover="var(--color-sun)" />
            </div>
          </div>
        </section>

        {/* LIFE */}
        <section id="life" className="on-paper relative overflow-x-clip bg-paper py-24 lg:py-36">
          <Arc color="var(--color-paper)" />
          <div className="wrap">
            <div className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
              <Title>Life outside the brackets</Title>
              <p className="max-w-[34rem] text-lg">
                Maldives, Malaysia, the hills at home. He works hard, then goes out and enjoys what the work has built.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-2 items-start gap-x-4 gap-y-10 lg:mt-24 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
              {life.map((l, i) => (
                <figure
                  key={l.photo}
                  className={`drift max-lg:even:mt-10 ${l.cls}`}
                  style={{ "--d": `${l.d * 2}px`, "--t": `${[-5, 4, 6, -4, 3, 5][i]}deg` } as React.CSSProperties}
                >
                  <Blinds name={l.photo} alt={l.alt} vw="(min-width: 1024px) 40vw, 50vw" />
                  <figcaption className="mt-3 font-semibold leading-snug">{l.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAITH: the quiet one */}
        <section className="bg-ink text-white">
          <div className="grid items-center lg:grid-cols-2">
            <div className="overflow-clip">
              <Photo
              name="kiriwehera"
              alt="Samitha in white, hands together in worship before a Buddha statue at night"
              className="push h-[75svh] w-full object-cover object-[50%_65%] lg:h-svh"
              />
            </div>
            <div className="px-5 py-20 lg:px-20">
              <Title>And then, quiet</Title>
              <p className="mt-6 max-w-[26rem] text-lg text-mist">
                Kiri Vehera, Kataragama. Flowers, a white shirt and a few minutes without a timetable.
              </p>
            </div>
          </div>
        </section>

        {/* RECOMMENDATIONS */}
        <section id="recommendations" className="on-paper relative bg-paper py-24 lg:py-36">
          <Arc color="var(--color-paper)" />
          <div className="wrap">
            <Title>Were you in his class?</Title>
            <p className="mb-14 mt-6 max-w-[34rem] text-lg">
              Past students, this space is yours. Write a recommendation for the students who come next.
            </p>
            <Recommend />
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="graph relative overflow-x-clip bg-ink pb-32 pt-24 text-white md:pb-16 lg:pt-36">
          <Arc color="var(--color-ink)" />
          <Orbits />
          <div className="wrap relative">
            <Title>Talk to Samitha</Title>
            <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
              <div>
                {contact.phones.map((p) => (
                  <a
                    data-r
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    className="num block py-1 text-[clamp(2.7rem,7.4vw,6.2rem)] font-bold leading-none transition-colors hover:text-sun"
                  >
                    <Letters text={p.label} />
                  </a>
                ))}
                <a className="btn btn-sun mt-8" href={wa("Hello Sir, I would like to know about your mathematics classes.")}>
                  Message on WhatsApp
                </a>
              </div>
              <address className="not-italic lg:self-end">
                <p className="h-md">Maxicon Institute</p>
                <p className="mt-1 text-lg text-mist">Kiribathgoda, Sri Lanka</p>
                <p className="mt-5 flex flex-wrap gap-x-7">
                  <a className="link py-2" href={contact.map}>Get directions</a>
                  <a className="link py-2" href={contact.facebook}>Facebook</a>
                </p>
              </address>
            </div>
            <footer className="mt-24 flex flex-wrap justify-between gap-3 border-t border-mist/30 pt-6 text-mist">
              <div>
                <p>© 2026 All rights reserved</p>
                <p>
                  Powered by{" "}
                  <a className="link inline-block py-1 text-white" href="https://ceylontechlabs.duckdns.org/" target="_blank" rel="noopener">
                    CeylonTech Labs
                  </a>{" "}
                  <a className="inline-block py-1 hover:text-white" href="tel:+94705584634">
                    [+94 70 558 4634]
                  </a>
                </p>
              </div>
              <a href="#top" className="py-2 hover:text-white">Back to the top</a>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
