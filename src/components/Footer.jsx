export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3><i className="fas fa-building"></i> Company</h3>
                    <ul>
                        <li><a href="#about"><i className="fas fa-user"></i> About Us</a></li>
                        <li><a href="#careers"><i className="fas fa-briefcase"></i> Careers</a></li>
                        <li><a href="#press"><i className="fas fa-newspaper"></i> Press</a></li>
                        <li><a href="#blog"><i className="fas fa-blog"></i> Blog</a></li>
                        <li><a href="#contact"><i className="fas fa-envelope"></i> Contact</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3><i className="fas fa-box"></i> Products</h3>
                    <ul>
                        <li><a href="#web-app"><i className="fas fa-globe"></i> Web App</a></li>
                        <li><a href="#mobile-app"><i className="fas fa-mobile-alt"></i> Mobile App</a></li>
                        <li><a href="#api"><i className="fas fa-code"></i> API</a></li>
                        <li><a href="#pricing"><i className="fas fa-tag"></i> Pricing</a></li>
                        <li><a href="#docs"><i className="fas fa-book"></i> Documentation</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3><i className="fas fa-headset"></i> Support</h3>
                    <ul>
                        <li><a href="#help"><i className="fas fa-question-circle"></i> Help Center</a></li>
                        <li><a href="#community"><i className="fas fa-users"></i> Community</a></li>
                        <li><a href="#status"><i className="fas fa-signal"></i> Status</a></li>
                        <li><a href="#faqs"><i className="fas fa-comments"></i> FAQs</a></li>
                        <li><a href="#tutorials"><i className="fas fa-graduation-cap"></i> Tutorials</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3><i className="fas fa-gavel"></i> Legal</h3>
                    <ul>
                        <li><a href="#terms"><i className="fas fa-file-contract"></i> Terms of Service</a></li>
                        <li><a href="#privacy"><i className="fas fa-shield-alt"></i> Privacy Policy</a></li>
                        <li><a href="#cookies"><i className="fas fa-cookie"></i> Cookie Policy</a></li>
                        <li><a href="#gdpr"><i className="fas fa-lock"></i> GDPR</a></li>
                        <li><a href="#security"><i className="fas fa-user-shield"></i> Security</a></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2024 Your Company. All rights reserved.</p>
            </div>
        </footer>
    );
}