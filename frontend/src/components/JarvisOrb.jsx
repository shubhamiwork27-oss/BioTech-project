import SignalOrb from './reactbits/SignalOrb';

export default function JarvisOrb({ aiState, message, onOrbClick }) {
  return (
    <section className="bj-panel bj-assistant" aria-label="BIO-JARVIS Voice Assistant">
      <div className="bj-assistant__orb-wrap">
        <SignalOrb
          state={aiState}
          size={62}
          color="#0284c7"
          highlight="#7dd3fc"
          speed={1}
          intensity={1.08}
          followPointer
          onClick={onOrbClick}
          ariaLabel={`BIO-JARVIS assistant (${aiState})`}
        />
        <div className="bj-assistant__ring" aria-hidden="true" />
      </div>

      <div className="bj-assistant__content">
        <div className="bj-assistant__top">
          <span className="bj-assistant__label">BIO-JARVIS CORE</span>
          <span className="bj-assistant__state">{aiState}</span>
        </div>
        <p className="bj-assistant__msg">{message}</p>
      </div>
    </section>
  );
}
