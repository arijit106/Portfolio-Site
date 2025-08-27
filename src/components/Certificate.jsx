export default function Certificates(){
    return(
        <section id="certs">
            <div className="section-head">
                <div>
                    <div className="section-title">Certificates</div>
                    <div className="section-sub">Verified credentials and workshops.</div>
                </div>
                <a className="btn ghost" href="#" target="_blank"><i className='bx bx-id-card'></i> Verify on Credly</a>
            </div>
            <div className="timeline">
                <div className="cert">
                    <i className='bx bxs-badge-check'></i>
                    <div>
                        <div className="name">Java Foundations</div>
                        <div className="org">Oracle Academy • Issued Jul 2025 • Credential ID: ABC‑123</div>
                    </div>
                    <a className="btn ghost" href="#" target="_blank">Show</a>
                </div>
                <div className="cert">
                    <i className='bx bxs-badge-check'></i>
                    <div>
                        <div className="name">Operating Systems</div>
                        <div className="org">NPTEL • Issued Apr 2025 • Score: 84%</div>
                    </div>
                    <a className="btn ghost" href="#" target="_blank">Show</a>
                </div>
                <div className="cert">
                    <i className='bx bxs-badge-check'></i>
                    <div>
                        <div className="name">Git & GitHub</div>
                        <div className="org">Coursera • Issued Jan 2025 • Credential ID: XYZ‑987</div>
                    </div>
                    <a className="btn ghost" href="#" target="_blank">Show</a>
                </div>
            </div>
        </section>
    )
}