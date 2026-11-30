import ScrollWords from './motion/ScrollWords';

const STATEMENT =
  'Most projects stall between the idea and the launch. That gap is where I work: strategy, design, code, data and deployment, by one pair of hands, until real people use it.';

// One sentence, read at the pace of the scroll.
const Statement = () => (
  <section className="a-section">
    <div className="a-shell">
      <ScrollWords
        text={STATEMENT}
        highlight={['gap', 'real', 'people', 'use']}
        className="a-statement mx-auto max-w-[22ch] text-center md:max-w-[24ch]"
      />
    </div>
  </section>
);

export default Statement;
