export default function Projects(){

    return(
          <section id="projects">
            <div className="section-head">
                <div>
                    <div className="section-title">Featured Projects</div>
                    <div className="section-sub">Hand‑picked work. Click to view live / code.</div>
                </div>
                <a className="btn ghost" href="https://github.com/arijit106?tab=repositories" target="_blank" rel="noreferrer"><i className='bx bxl-github'></i> All Repos</a>
            </div>
            <div className="cards">
                {/*Projects */} 
                <article className="card">
                    <a className="thumb" href="https://app--exam-craft-ai-277a21bc.base44.app/login?from_url=https://app--exam-craft-ai-277a21bc.base44.app/&app_id=68984ccbad250a92277a21bc" target="_blank" aria-label="Open project">
                        <span>AI Question Paper Generator</span>
                    </a>
                    <div className="body">
                        <h3>AI Question Paper Generator</h3>
                        <p className="meta"><i className='bx bx-time-five'></i><span>2025</span> • <i className='bx bx-star'></i><span>MCA 3rd sem project</span></p>
                        <div className="tags">
                            <span className="tag">Python</span><span className="tag">FastAPI</span><span className="tag">LLM</span><span className="tag">HTML</span>
                        </div>
                        <div className="actions">
                            <a className="btn" href="https://app--exam-craft-ai-277a21bc.base44.app/login?from_url=https://app--exam-craft-ai-277a21bc.base44.app/&app_id=68984ccbad250a92277a21bc" target="_blank" rel="noreferrer"><i className='bx bx-link-external'></i> Live</a>
                            <a className="btn ghost" href="https://github.com/arijit106/Aque.git" target="_blank" rel="noreferrer"><i className='bx bxl-github'></i> Code</a>
                        </div>
                    </div>
                </article>

                <article className="card">
                    <a className="thumb" href="https://pibceskillindia.in" target="_blank"><span>PIBCE Skill India</span></a>
                    <div className="body">
                        <h3>PIBCE SKILL INDIA — Edu Website</h3>
                        <p className="meta"><i className='bx bx-time-five'></i><span>2025</span> • <i className='bx bx-rocket'></i><span>Responsive UI</span></p>
                        <div className="tags"><span className="tag">HTML</span><span className="tag">CSS</span><span className="tag">JS</span><span className="tag">Swiper.js</span></div>
                        <div className="actions">
                            <a className="btn ghost" href="#" target="_blank"><i className='bx bxl-github'></i> Code</a>
                        </div>
                    </div>
                </article>
                
                <article className="card">
                    <a className="thumb" href="#" target="_blank"><span>Billing App</span></a>
                    <div className="body">
                        <h3>Stock Market Analysis</h3>
                        <p className="meta"><i className='bx bx-time-five'></i><span>2025</span> • <i className='bx bx-cog'> MCA 2nd sem project</i><span></span></p>
                        <div className="tags"><span className="tag">Python</span></div>
                        <div className="actions">
                            <a className="btn ghost" href="https://github.com/arijit106/Stock-Market-Analysis.git" target="_blank"><i className='bx bxl-github'></i> Code</a>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    )
}