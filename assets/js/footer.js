class SidebarFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <footer>
			<ul class="feature-icons">
				<li><a href="mailto: ElisabethKintzel@gmx.de" target="_blank"  class="icon solid fa-envelope"><span class="label">Email</span></a></li>
				<li><a href="https://github.com/chaotic-pan" target="_blank"  class="icon brands fa-github"><span class="label">Github</span></a></li>
				<li><a href="https://www.linkedin.com/in/liz-kintzel-b44074201/" target="_blank"  class="icon brands fa-linkedin"><span class="label">LinkedIn</span></a></li>
			</ul>
		</footer>`
    }
}

customElements.define('sidebar-footer', SidebarFooter);

class PageFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
        <section id="footer">
			<div class="container"> 
				<ul class="copyright">
					<li> © 2027 Liz Kintzel </li><li>Design based on: <a href="https://html5up.net">HTML5 UP</a></li>
				</ul>
			</div>
		</section>
        `
    }
}

customElements.define('page-footer', PageFooter)

class Header extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.innerHTML = `
        <section id="footer">
			<div class="container"> 
				<ul class="copyright">
					<li> © 2027 Liz Kintzel </li><li>Design based on: <a href="https://html5up.net">HTML5 UP</a></li>
				</ul>
			</div>
		</section>
    `;
    }
}

customElements.define('header-component', Header);