import React from "react";

export const TrackRecordSection: React.FC = () => {
  return (
    <section className="section container track-record" id="track-record" aria-labelledby="track-title">
      <p className="eyebrow">Our track record</p>
      <h2 id="track-title">Experience that adds up.</h2>
      <dl className="stats">
        <div>
          <dt>Projects completed</dt>
          <dd>
            288<span>+</span>
          </dd>
        </div>
        <div>
          <dt>Happy customers</dt>
          <dd>
            98<span>+</span>
          </dd>
        </div>
        <div>
          <dt>Awards received</dt>
          <dd>9</dd>
        </div>
        <div>
          <dt>Years in operations</dt>
          <dd>
            8<span>+</span>
          </dd>
        </div>
      </dl>
    </section>
  );
};
