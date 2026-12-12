import ExternalLink from '../components/ExternalLink'

export default function Closing() {
  return (
    <section id="download" aria-labelledby="closing-title" className="border-t border-line py-28 sm:py-44">
      <div className="shell">
        <h2 id="closing-title" className="display text-[clamp(3rem,9vw,8rem)]">
          <span className="block text-neutral-500">Stop imagining what you could build.</span>
          <span className="block">Start building it.</span>
        </h2>
        <div className="mt-14 flex flex-col items-start gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg text-mute">Free. Your API keys. Your creations.</p>
          <ExternalLink to="download" className="btn btn-solid w-full min-w-60 sm:w-auto">Start building with Brik</ExternalLink>
        </div>
      </div>
    </section>
  )
}
