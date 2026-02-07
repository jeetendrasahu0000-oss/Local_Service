import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from "react-router-dom";
import style from "./Header.module.css";
import { 
  FiHome, 
  FiSearch, 
  FiMapPin, 
  FiTool,
  FiUser,
  FiMenu,
  FiX,
  FiPhone,
  FiClock,
  FiChevronDown,
  FiChevronUp,
  FiChevronRight,
  FiPlus,
  FiMinus
} from 'react-icons/fi';

const Header = ({ serviceCategories = [], user = null, notifications = 0, city = "Location" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredServices, setFilteredServices] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [expandedService, setExpandedService] = useState(null);
  const [showServicesDropdown, setShowServicesDropdown] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);
  const servicesRef = useRef(null);
  const dropdownRef = useRef(null);

  // Default service categories with sub-services
  const defaultServiceCategories = [
    { 
      id: 'electrician', 
      name: 'Electrician', 
      icon: '⚡', 
      path: '/services/electrician',
      subServices: [
        { name: 'Wiring & Rewiring', path: '/services/electrician/wiring' },
        { name: 'Switchboard Repair', path: '/services/electrician/switchboard' },
        { name: 'Light Installation', path: '/services/electrician/lighting' },
        { name: 'Fan Installation', path: '/services/electrician/fan' },
        { name: 'Inverter Setup', path: '/services/electrician/inverter' }
      ]
    },
    { 
      id: 'plumber', 
      name: 'Plumber', 
      icon: '🔧', 
      path: '/services/plumber',
      subServices: [
        { name: 'Pipe Repair', path: '/services/plumber/pipe-repair' },
        { name: 'Tap Installation', path: '/services/plumber/tap' },
        { name: 'Water Heater', path: '/services/plumber/water-heater' },
        { name: 'Drain Cleaning', path: '/services/plumber/drain' },
        { name: 'Bathroom Fittings', path: '/services/plumber/bathroom' }
      ]
    },
    { 
      id: 'cleaning', 
      name: 'Cleaning', 
      icon: '🧹', 
      path: '/services/cleaning',
      subServices: [
        { name: 'Home Cleaning', path: '/services/cleaning/home' },
        { name: 'Office Cleaning', path: '/services/cleaning/office' },
        { name: 'Carpet Cleaning', path: '/services/cleaning/carpet' },
        { name: 'Sofa Cleaning', path: '/services/cleaning/sofa' },
        { name: 'Window Cleaning', path: '/services/cleaning/window' }
      ]
    },
    { 
      id: 'carpenter', 
      name: 'Carpenter', 
      icon: '🔨', 
      path: '/services/carpenter',
      subServices: [
        { name: 'Furniture Repair', path: '/services/carpenter/furniture' },
        { name: 'Door Installation', path: '/services/carpenter/doors' },
        { name: 'Kitchen Cabinets', path: '/services/carpenter/kitchen' },
        { name: 'Bed Frame Making', path: '/services/carpenter/bed' },
        { name: 'Wood Polishing', path: '/services/carpenter/polishing' }
      ]
    },
    { 
      id: 'painter', 
      name: 'Painter', 
      icon: '🎨', 
      path: '/services/painter',
      subServices: [
        { name: 'Wall Painting', path: '/services/painter/wall' },
        { name: 'Texture Painting', path: '/services/painter/texture' },
        { name: 'Waterproofing', path: '/services/painter/waterproofing' },
        { name: 'Wood Polish', path: '/services/painter/wood-polish' },
        { name: 'Wallpaper Installation', path: '/services/painter/wallpaper' }
      ]
    },
    { 
      id: 'ac-repair', 
      name: 'AC Repair', 
      icon: '❄️', 
      path: '/services/ac-repair',
      subServices: [
        { name: 'AC Service', path: '/services/ac-repair/service' },
        { name: 'AC Gas Filling', path: '/services/ac-repair/gas' },
        { name: 'AC Installation', path: '/services/ac-repair/installation' },
        { name: 'AC Repair', path: '/services/ac-repair/repair' },
        { name: 'Split AC Service', path: '/services/ac-repair/split' }
      ]
    },
    { 
      id: 'appliance', 
      name: 'Appliance Repair', 
      icon: '🛠️', 
      path: '/services/appliance-repair',
      subServices: [
        { name: 'Refrigerator', path: '/services/appliance/refrigerator' },
        { name: 'Washing Machine', path: '/services/appliance/washing-machine' },
        { name: 'Microwave', path: '/services/appliance/microwave' },
        { name: 'Geyser', path: '/services/appliance/geyser' },
        { name: 'Chimney', path: '/services/appliance/chimney' }
      ]
    },
    { 
      id: 'pest-control', 
      name: 'Pest Control', 
      icon: '🐜', 
      path: '/services/pest-control',
      subServices: [
        { name: 'Cockroach Control', path: '/services/pest/cockroach' },
        { name: 'Termite Control', path: '/services/pest/termite' },
        { name: 'Rodent Control', path: '/services/pest/rodent' },
        { name: 'Mosquito Control', path: '/services/pest/mosquito' },
        { name: 'Bed Bug Control', path: '/services/pest/bed-bug' }
      ]
    },
  ];

  const services = serviceCategories.length > 0 ? serviceCategories : defaultServiceCategories;

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close suggestions and dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close search suggestions
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setFilteredServices([]);
      }
      
      // Close services dropdown
      if (
        servicesRef.current && 
        !servicesRef.current.contains(event.target) &&
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target)
      ) {
        setShowServicesDropdown(false);
        setExpandedService(null);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter services based on search query
  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = services.filter(service =>
        service.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredServices(filtered.slice(0, 6));
    } else {
      setFilteredServices([]);
    }
  }, [searchQuery, services]);

  const navItems = [
    { path: "/", label: "Home", icon: <FiHome /> },
    { 
      path: "/services", 
      label: "Services", 
      hasDropdown: true,
      onClick: (e) => {
        e.preventDefault();
        setShowServicesDropdown(!showServicesDropdown);
      }
    },
    { path: "/emergency-services", label: "Emergency Services" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  const handleServiceClick = (service) => {
    navigate(service.path);
    setIsMenuOpen(false);
    setSearchQuery('');
    setFilteredServices([]);
    setShowServicesDropdown(false);
  };

  const handleSubServiceClick = (subServicePath, e) => {
    e.stopPropagation();
    navigate(subServicePath);
    setShowServicesDropdown(false);
    setIsMenuOpen(false);
  };

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setFilteredServices([]);
    }
  };

  const toggleServiceExpansion = (serviceId, e) => {
    e.stopPropagation();
    setExpandedService(expandedService === serviceId ? null : serviceId);
  };

  return (
    <header className={`${style.header} ${scrolled ? style.scrolled : ''}`}>
      {/* Main Header */}
      <div className={style.container}>
        {/* Logo Section */}
        <div className={style.logoSection} onClick={() => navigate('/')}>
          <div className={style.logo}>
            <div className={style.logoIcon}>
              <div className={style.logoGradient}>
                <FiTool className={style.logoToolIcon} />
              </div>
            </div>
            <div className={style.logoText}>
              <h1 className={style.brandName}>ServicePro</h1>
              <p className={style.tagline}>Professional Local Services</p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className={style.navDesktop}>
          {navItems.map((item) => (
            <div key={item.path} className={style.navItemWrapper}>
              {item.hasDropdown ? (
                <button
                  ref={servicesRef}
                  className={`${style.navLink} ${style.navLinkWithDropdown} ${location.pathname.startsWith('/services') ? style.activeLink : ''}`}
                  onClick={item.onClick}
                  onMouseEnter={() => setShowServicesDropdown(true)}
                >
                  <span>{item.label}</span>
                  {showServicesDropdown ? (
                    <FiChevronUp className={style.dropdownIcon} />
                  ) : (
                    <FiChevronDown className={style.dropdownIcon} />
                  )}
                </button>
              ) : (
                <Link 
                  to={item.path}
                  className={`${style.navLink} ${location.pathname === item.path ? style.activeLink : ''}`}
                  onClick={() => setShowServicesDropdown(false)}
                >
                  <span>{item.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Services Dropdown */}
        {showServicesDropdown && (
          <div 
            ref={dropdownRef}
            className={style.servicesDropdown}
            onMouseEnter={() => setShowServicesDropdown(true)}
            onMouseLeave={() => setShowServicesDropdown(false)}
          >
            <div className={style.dropdownGrid}>
              {services.map((service) => (
                <div 
                  key={service.id}
                  className={`${style.serviceCategory} ${expandedService === service.id ? style.expanded : ''}`}
                  onClick={() => handleServiceClick(service)}
                >
                  <div className={style.serviceCategoryHeader}>
                    <div className={style.serviceCategoryMain}>
                      <span className={style.serviceCategoryIcon}>
                        {service.icon}
                      </span>
                      <span className={style.serviceCategoryName}>
                        {service.name}
                      </span>
                    </div>
                    
                    {service.subServices && service.subServices.length > 0 && (
                      <button 
                        className={style.expandButton}
                        onClick={(e) => toggleServiceExpansion(service.id, e)}
                      >
                        {expandedService === service.id ? (
                          <FiMinus className={style.expandIcon} />
                        ) : (
                          <FiPlus className={style.expandIcon} />
                        )}
                      </button>
                    )}
                  </div>
                  
                  {expandedService === service.id && service.subServices && (
                    <div className={style.subServicesList}>
                      {service.subServices.map((subService, index) => (
                        <div 
                          key={index}
                          className={style.subServiceItem}
                          onClick={(e) => handleSubServiceClick(subService.path, e)}
                        >
                          <span className={style.subServiceDot}>•</span>
                          {subService.name}
                          <FiChevronRight className={style.subServiceArrow} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className={style.dropdownFooter}>
              <Link to="/services" className={style.viewAllBtn}>
                View All Services
              </Link>
            </div>
          </div>
        )}

        {/* Right Section */}
        <div className={style.rightSection}>
          {/* Location */}
          <div className={style.location}>
            <FiMapPin className={style.locationIcon} />
            <span className={style.locationText}>{city}</span>
          </div>
          
          {/* Search Container */}
          <div className={style.searchContainer} ref={searchRef}>
            <div className={style.searchWrapper}>
              <FiSearch className={style.searchIcon} />
              <input 
                type="text" 
                placeholder="Search electricians, plumbers, cleaners..." 
                className={style.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearch}
              />
            </div>
            
            {/* Search Suggestions */}
            {filteredServices.length > 0 && (
              <div className={style.searchSuggestions}>
                <div className={style.suggestionsHeader}>
                  <span>Popular Services</span>
                </div>
                {filteredServices.map((service) => (
                  <div 
                    key={service.id}
                    className={style.suggestionItem}
                    onClick={() => handleServiceClick(service)}
                  >
                    <span className={style.suggestionIcon}>
                      {service.icon}
                    </span>
                    <div className={style.suggestionContent}>
                      <span className={style.suggestionText}>{service.name}</span>
                      {service.subServices && (
                        <div className={style.subServices}>
                          {service.subServices.slice(0, 3).map((sub, index) => (
                            <span key={index} className={style.subService}>
                              {sub.name}
                            </span>
                          ))}
                          {service.subServices.length > 3 && (
                            <span className={style.moreSubServices}>
                              +{service.subServices.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <FiChevronRight className={style.chevronRight} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Login Button */}
          <div className={style.authSection}>
            {user ? (
              <div className={style.userProfile}>
                <div className={style.userAvatar}>
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} />
                  ) : (
                    <FiUser className={style.userIcon} />
                  )}
                  {notifications > 0 && (
                    <span className={style.notificationBadge}>{notifications}</span>
                  )}
                </div>
                <div className={style.userInfo}>
                  <span className={style.userName}>{user.name?.split(' ')[0] || 'User'}</span>
                </div>
              </div>
            ) : (
              <button 
                className={style.loginBtn}
                onClick={() => navigate('/login')}
              >
                <FiUser className={style.loginIcon} />
                <span>Login</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className={style.menuToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Mobile Navigation Overlay */}
        {isMenuOpen && (
          <div className={style.mobileOverlay}>
            <div className={style.mobileMenu}>
              {/* Mobile Header */}
              <div className={style.mobileHeader}>
                <div className={style.mobileLogo} onClick={() => navigate('/')}>
                  <div className={style.logoGradient}>
                    <FiTool className={style.logoToolIcon} />
                  </div>
                  <span className={style.mobileBrandName}>ServicePro</span>
                </div>
                <button 
                  className={style.closeMenu}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FiX />
                </button>
              </div>
              
              {/* Mobile Location */}
              <div className={style.mobileLocation}>
                <FiMapPin />
                <span>{city}</span>
              </div>
              
              {/* Mobile Search */}
              <div className={style.mobileSearch}>
                <div className={style.mobileSearchWrapper}>
                  <FiSearch className={style.mobileSearchIcon} />
                  <input 
                    type="text" 
                    placeholder="Search services..." 
                    className={style.mobileSearchInput}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              {/* Mobile Navigation */}
              <div className={style.mobileNav}>
                {navItems.map((item) => (
                  <Link 
                    key={item.path} 
                    to={item.path}
                    className={`${style.mobileNavLink} ${location.pathname === item.path ? style.mobileActiveLink : ''}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.icon && <span className={style.mobileNavIcon}>{item.icon}</span>}
                    <span>{item.label}</span>
                    {item.label === "Emergency Services" && (
                      <span className={style.mobileEmergencyBadge}>
                        <FiClock />
                      </span>
                    )}
                  </Link>
                ))}
              </div>
              
              {/* Mobile Services Grid with Subservices */}
              <div className={style.mobileServices}>
                <h4 className={style.mobileServicesTitle}>All Services</h4>
                <div className={style.mobileServicesGrid}>
                  {services.slice(0, 8).map((service) => (
                    <div 
                      key={service.id}
                      className={style.mobileServiceItem}
                    >
                      <div 
                        className={style.mobileServiceHeader}
                        onClick={() => handleServiceClick(service)}
                      >
                        <span className={style.mobileServiceIcon}>
                          {service.icon}
                        </span>
                        <span className={style.mobileServiceName}>{service.name}</span>
                        {service.subServices && service.subServices.length > 0 && (
                          <button 
                            className={style.mobileExpandButton}
                            onClick={(e) => toggleServiceExpansion(service.id, e)}
                          >
                            {expandedService === service.id ? (
                              <FiMinus className={style.mobileExpandIcon} />
                            ) : (
                              <FiPlus className={style.mobileExpandIcon} />
                            )}
                          </button>
                        )}
                      </div>
                      
                      {/* Mobile Subservices */}
                      {expandedService === service.id && service.subServices && (
                        <div className={style.mobileSubServices}>
                          {service.subServices.map((sub, index) => (
                            <div 
                              key={index}
                              className={style.mobileSubServiceItem}
                              onClick={(e) => handleSubServiceClick(sub.path, e)}
                            >
                              {sub.name}
                            </div>
                          ))}
                          {service.subServices.length > 3 && (
                            <div className={style.mobileViewMore} onClick={() => handleServiceClick(service)}>
                              +{service.subServices.length - 3} more
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Mobile Login */}
              <div className={style.mobileAuth}>
                {user ? (
                  <div className={style.mobileUserInfo}>
                    <div className={style.mobileUserAvatar}>
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} />
                      ) : (
                        <FiUser />
                      )}
                    </div>
                    <div>
                      <div className={style.mobileUserName}>{user.name}</div>
                      <div className={style.mobileUserEmail}>{user.email}</div>
                    </div>
                  </div>
                ) : (
                  <button 
                    className={style.mobileLoginBtn}
                    onClick={() => {
                      navigate('/login');
                      setIsMenuOpen(false);
                    }}
                  >
                    <FiUser />
                    <span>Login to Your Account</span>
                  </button>
                )}
              </div>
              
              {/* Emergency Services Button */}
              <button 
                className={style.mobileEmergencyBtn}
                onClick={() => {
                  navigate('/emergency-services');
                  setIsMenuOpen(false);
                }}
              >
                <FiPhone />
                <div className={style.emergencyInfo}>
                  <span className={style.emergencyTitle}>Emergency Services</span>
                </div>
                <span className={style.emergencyCall}>Call Now</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

// Default props for the component
Header.defaultProps = {
  serviceCategories: [],
  user: null,
  notifications: 0,
  city: "Location"
};

export default Header;