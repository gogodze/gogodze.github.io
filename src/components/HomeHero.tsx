import sculpture from "../assets/sculpture.webp";
import {profile} from "../constants/portfolio";
import {ButtonLink} from "./ui/Button";
import Icon from "./ui/Icon";
import StackMarquee from "./StackMarquee";

export default function HomeHero() {
    return (
        <section className="hero shell">
            <div className="hero-card">
                <div className="hero-grid" aria-hidden="true"/>
                <div className="hero-content">
                    {/*<div className="available">*/}
                    {/*    <span className="available-dot" aria-hidden="true"/> Open to interesting projects <Icon*/}
                    {/*    name="arrow_outward" size={12}/>*/}
                    {/*</div>*/}
                    <div className="hero-intro">INDEPENDENT DEVELOPER &amp; CREATIVE THINKER</div>
                    <h1>
                        Good code.
                        <br/>
                        Great <span>experiences.</span>
                    </h1>
                    <p>
                        I’m {profile.name}, a full-stack developer working with C# and .NET.
                        <br className="desktop-break"/> {profile.intro}
                    </p>
                    <div className="hero-buttons">
                        <ButtonLink href="#work" variant="accent" endIcon="arrow_outward" iconSize={17}>
                            Explore my work
                        </ButtonLink>
                        <ButtonLink href="/experience/" variant="accent-outline" endIcon="arrow_outward" iconSize={17}>
                            Work experience
                        </ButtonLink>
                        <ButtonLink href="/about/" variant="plain" className="hero-about" endIcon="arrow_forward"
                                    iconSize={15}>
                            A little about me
                        </ButtonLink>
                    </div>
                </div>
                <div className="hero-sculpture">
                    <div className="sculpture-wrap" aria-hidden="true">
                        <div className="orb-glow"/>
                        <img className="sculpture" src={sculpture} width={1000} height={1000} alt=""/>
                    </div>
                    <div className="floating-label label-code">
            <span className="float-icon">
              <Icon name="code" size={18}/>
            </span>
                        <div>
                            Built with intention<span>From the first line.</span>
                        </div>
                        <Icon name="add" className="label-plus" size={15}/>
                    </div>
                    <div className="floating-label label-detail">
                        <Icon name="auto_awesome" className="small-spark" size={21}/> A thing for the details.
                    </div>
                </div>
                <div className="hero-bottom">
                    <StackMarquee/>
                </div>
            </div>
        </section>
    );
}
