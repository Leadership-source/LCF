import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPublishedQuotes, type PublicQuote } from "../api/services/public/quote.service";

const linkedInCompany = "https://www.linkedin.com/company/leadership-conference-forum/";
const pageSize = 9;

const originals = [
  ["elizabeth idowu", "/lcf-voices-elizabeth-idowu.jpg"],
  ["pascal fintoni", "/lcf-voices-pascal-fintoni.jpg"],
  ["simon clayton", "/lcf-voices-simon-clayton.jpg"],
  ["andy hadfield", "/lcf-voices-andy-hadfield.png"],
  ["ngozi lyn cole", "/lcf-voices-ngozi-lyn-cole.jpg"],
  ["david d'souza", "/lcf-voices-david-dsouza.jpg"],
  ["maria bostock", "/lcf-voices-maria-bostock.jpg"],
  ["jonathan eaton", "/lcf-voices-jonathan-eaton.jpg"],
  ["juliet sanders", "/lcf-voices-juliet-sanders.jpg"],
  ["kate o'sullivan", "/lcf-voices-kate-osullivan.jpg"],
  ["maryam shadman-pajouh", "/lcf-voices-maryam-shadman-pajouh.jpg"],
  ["ammar mirza", "/ammar-mirza-leadership-quote.jpg"],
  ["mark simpson", "/lcf-voices-mark-simpson.png"],
  ["wade tovey", "/lcf-voices-wade-tovey.png"],
  ["huw roberts", "/lcf-voices-huw-roberts.png"],
  ["michael nicholas", "/lcf-voices-michael-nicholas.png"],
  ["leslie morley", "/lcf-voices-leslie-morley.png"],
  ["abimbola adegbuyi", "/lcf-voices-abimbola-adegbuyi.png"],
  ["christine (bull) cary", "/lcf-voices-christine-cary.png"],
  ["richard o'neill", "/lcf-voices-richard-oneill.png"],
  ["imran anwar", "/lcf-voices-imran-anwar.jpg"],
  ["shakil butt", "/lcf-voices-shakil-butt.png"],
  ["juliet amos", "/lcf-voices-juliet-amos.jpg"],
] as const;

// Add a link here only after verifying that it opens the matching published post.
const originalPosts = [
  ["pascal fintoni", "https://www.linkedin.com/feed/update/urn:li:activity:7526932545867915266"],
  ["simon clayton", "https://www.linkedin.com/feed/update/urn:li:activity:7528011668115591169"],
  ["ngozi lyn cole", "https://www.linkedin.com/feed/update/urn:li:activity:7533462462319321088"],
  ["david d'souza", "https://www.linkedin.com/feed/update/urn:li:activity:7531650466775015424"],
  ["maria bostock", "https://www.linkedin.com/feed/update/urn:li:activity:7531288176909545473"],
  ["jonathan eaton", "https://www.linkedin.com/feed/update/urn:li:activity:7530563426062872579"],
  ["juliet sanders", "https://www.linkedin.com/feed/update/urn:li:activity:7529122705397211136"],
  ["maryam shadman-pajouh", "https://www.linkedin.com/posts/leadership-conference-forum_dr-maryam-shadman-pajouh-reminds-us-that-activity-7538535925451104257-txI2"],
  ["richard o'neill", "https://www.linkedin.com/posts/leadership-conference-forum_leadershipconferenceforum-lcfleadershipvoices-activity-7538173530379759616-JHWi"],
  ["huw roberts", "https://www.linkedin.com/posts/leadership-conference-forum_leadershipconferenceforum-lcfleadershipvoices-activity-7536723941084626945-MrFx"],
  ["wade tovey", "https://www.linkedin.com/posts/leadership-conference-forum_leadershipconferenceforum-lcfleadershipvoices-activity-7536361535590449154-VTHA"],
  ["imran anwar", "https://www.linkedin.com/posts/leadership-conference-forum_leadershipconferenceforum-lcfleadershipvoices-activity-7535999123154587648-EADC"],
  ["kate o'sullivan", "https://www.linkedin.com/posts/leadership-conference-forum_leadershipconferenceforum-lcfleadershipvoices-activity-7535636756033986560-8jpQ"],
  ["michael nicholas", "https://www.linkedin.com/posts/leadership-conference-forum_leadershipconferenceforum-lcfleadershipvoices-activity-7534187242378952705-s875"],
  ["leslie morley", "https://www.linkedin.com/posts/leadership-conference-forum_leadershipconferenceforum-lcfleadershipvoices-activity-7533824900336144386--MK6"],
] as const;

function normalise(value: string) {
  return value.toLocaleLowerCase("en-GB").replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim();
}

function artworkFor(name: string) {
  return originals.find(([key]) => normalise(name).includes(key))?.[1];
}

function VoiceCard({ voice }: { voice: PublicQuote }) {
  const art = artworkFor(voice.name);
  const linkedInPost = originalPosts.find(([name]) => normalise(voice.name).includes(name))?.[1];
  const portrait = voice.image?.startsWith("https://") ? voice.image : undefined;
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
      {art ? (
        <a
          href={art}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${voice.name}’s original quote graphic at full size (opens in a new tab)`}
          className="group flex aspect-[4/3] items-center justify-center bg-orange-50/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange-700"
        >
          <img
            src={art}
            alt={`Original leadership quote graphic featuring ${voice.name}`}
            loading="lazy"
            decoding="async"
            className="max-h-full w-full object-contain"
          />
        </a>
      ) : (
        <div className="flex min-h-32 items-center gap-4 bg-orange-50 p-5">
          {portrait ? (
            <img
              src={portrait}
              alt=""
              loading="lazy"
              decoding="async"
              width={80}
              height={80}
              className="h-20 w-20 rounded-full border-2 border-white object-cover shadow-sm"
            />
          ) : null}
          <span aria-hidden="true" className="select-none text-6xl font-bold leading-none text-orange-700">“</span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-purple-950 sm:text-lg">{voice.name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-700">{voice.role}</p>
        {art ? (
          <details className="mt-3 text-sm text-gray-800">
            <summary className="cursor-pointer font-semibold text-orange-800">Read quote as text</summary>
            <blockquote className="mt-2 whitespace-pre-line break-words leading-relaxed">{voice.quote}</blockquote>
          </details>
        ) : (
          <blockquote className="mt-4 whitespace-pre-line break-words text-base leading-relaxed text-gray-900">
            {voice.quote}
          </blockquote>
        )}
        <div className="mt-auto pt-5">
          <a
            href={linkedInPost ?? linkedInCompany}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center text-sm font-semibold text-[#0759a1] underline underline-offset-4 hover:text-[#063969]"
          >
            {linkedInPost ? "Read the original LinkedIn post" : "More from LCF on LinkedIn"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function LeadershipVoicesGallery() {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ["public-quotes"],
    queryFn: getPublishedQuotes,
    staleTime: 60_000,
  });
  const query = normalise(search);
  const all = Array.isArray(data) ? data : [];
  const withPhotocards = all.filter((q) => Boolean(artworkFor(q.name)));
  const quotes = withPhotocards.filter((q) => normalise(`${q.name} ${q.role} ${q.quote}`).includes(query));
  return (
    <section id="leadership-voices" aria-labelledby="leadership-voices-title" className="scroll-mt-24 border-t border-orange-100 bg-orange-50/40 px-4 py-12 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-wider text-orange-800">Get Involved</p>
        <h2 id="leadership-voices-title" className="mt-2 text-3xl font-bold tracking-tight text-purple-950 sm:text-4xl">Leadership Voices</h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-700">
          Explore original reflections from people who lead in different ways. Open a quote graphic at full size, read the words on this page, or discover more on LinkedIn.
        </p>
        <div className="mt-6">
          <label htmlFor="leadership-voices-search" className="block font-semibold text-gray-900">Search Leadership Voices</label>
          <input
            id="leadership-voices-search"
            type="search"
            value={search}
            onChange={(event) => { setSearch(event.target.value); setLimit(pageSize); }}
            placeholder="Search by name, role or keyword"
            className="mt-2 w-full max-w-lg rounded-xl border border-gray-400 bg-white px-4 py-3 text-base text-gray-900 focus:border-orange-700 focus:outline-2 focus:outline-orange-700"
          />
        </div>
        {isPending ? <p role="status" className="mt-5 text-gray-700">Loading leadership quotes…</p> :
         isError && all.length === 0 ? (
          <div className="mt-5 rounded-xl border border-orange-200 bg-white p-4">
            <p role="status" className="text-gray-800">The quotes could not load just now.</p>
            <button type="button" onClick={() => void refetch()} className="mt-2 min-h-11 font-semibold text-orange-800 underline">Try again</button>
          </div>
         ) : (
          <>
            <p role="status" className="my-5 text-sm text-gray-700">
              {quotes.length > 0 ? `Showing ${Math.min(quotes.length, limit)} of ${quotes.length} quotes` :
                query ? "No quotes match your search." : "No leadership photocards are available yet."}
            </p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {quotes.slice(0, limit).map((voice) => <VoiceCard key={voice.id} voice={voice} />)}
            </div>
            {quotes.length > limit ? (
              <button
                type="button"
                onClick={() => setLimit((count) => count + pageSize)}
                className="mt-7 min-h-11 rounded-xl border border-orange-800 bg-white px-5 py-2 font-semibold text-orange-800 hover:bg-orange-100"
              >
                Show more quotes
              </button>
            ) : null}
          </>
         )}
        <a href={linkedInCompany} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-semibold text-[#0759a1] underline underline-offset-4">
          Visit LCF’s official LinkedIn page<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
