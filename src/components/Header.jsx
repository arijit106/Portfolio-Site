function Header() {
return(
    <header className="nav">
        <div className="container nav-inner">
            <a className="brand" href="#home" aria-label="Go to home">
                <i className='bx bxs-planet'></i>
                <span>Arijit<span style={{opacity:".6"}}> Kundu</span></span>
            </a>
            <nav className="nav-links" aria-label="Primary">
                <a href="#projects">Projects</a>
                <a href="#certs">Certificates</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
                <button className="btn ghost" id="modeBtn" aria-pressed="false"><i className='bx bx-moon'></i> Toggle</button>
                <a className="btn" href="#contact"><i className='bx bx-paper-plane'></i> Hire Me</a>
            </nav>
        </div>
    </header>

)
}

export default Header