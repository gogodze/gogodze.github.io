import { homelab, profile } from "../constants/portfolio";
import { projectPath } from "../site";
import { ButtonLink } from "./ui/Button";
import Icon from "./ui/Icon";

export default function AboutPage() {
  return (
    <div id="about" className="about-page shell">
      <section className="about-section" aria-labelledby="about-title">
        <div className="about-main">
          <h1 id="about-title">
            Developer by trade.
            <br />
            <span>Curious by default.</span>
          </h1>
          <p>
            I’m {profile.name}, a full-stack developer based in {profile.location}. I build web apps with C# and .NET, and I like seeing them through from the interface to the server they run on.
          </p>
          <p>
            At Engini, I built reusable Blazor components and took features through testing and release. On contract work, I’ve worked on payments, authentication, and API performance.
          </p>
          <p>
            Outside work, I build FPV drones, 3D-print prototypes, and experiment with embedded systems. I also run a <a className="inline-link" href={projectPath(homelab)}>homelab</a> where I self-host services and try out deployment setups.
          </p>
          <ButtonLink href="/experience/" variant="text" endIcon="arrow_outward">
            A closer look at my experience
          </ButtonLink>
        </div>
        <div className="about-notes">
          <div className="note-top">
            <span className="note-dots">
              <i />
              <i />
              <i />
            </span>
            <span>workbench.txt</span>
            <Icon name="code" size={14} />
          </div>
          <div className="note-body">
            <div>
              <span>01</span>
              <code>
                <i>const</i> workbench = {"{"}
              </code>
            </div>
            <div>
              <span>02</span>
              <code>
                {" "}
                location: <em>&quot;Tbilisi&quot;</em>,
              </code>
            </div>
            <div>
              <span>03</span>
              <code>
                {" "}
                build: <em>&quot;FPV drones&quot;</em>,
              </code>
            </div>
            <div>
              <span>04</span>
              <code>
                {" "}
                print: <em>&quot;3D prototypes&quot;</em>,
              </code>
            </div>
            <div>
              <span>05</span>
              <code>
                {" "}
                host: <em>&quot;Homelab services&quot;</em>,
              </code>
            </div>
            <div>
              <span>06</span>
              <code>
                {" "}
                tinker: <em>&quot;Embedded systems&quot;</em>
              </code>
            </div>
            <div>
              <span>07</span>
              <code>{"};"}</code>
            </div>
            <div className="note-comment">
              <span>08</span>
              <code>{"// Always a work in progress."}</code>
            </div>
          </div>
          <div className="note-footer">
            <span>
              <span className="note-status-dot" /> All systems curious
            </span>
            <span>
              UTF-8 <Icon name="check" size={12} />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
