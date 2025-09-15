import React from 'react'

const Navbar = () => {
  return (
    <>
    <>
  {/* Back To Top - Start */}
  <div className="backtotop">
    <a href="#" className="scroll">
      <i className="fa-solid fa-arrow-up" />
    </a>
  </div>
  {/* Back To Top - End */}
  {/* Preloader - Start */}
  <div id="preloader">
    <div className="line-1" />
    <div className="line-2" />
    <div className="line-3" />
    <div className="line-4" />
  </div>
  {/* Preloader - End */}
  {/* Site Header - Start
================================================== */}
  <header className="site_header">
    <div className="nav_wrapper">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-3 col-5 d-flex align-items-center">
            <div className="site_logo">
              <a className="site_link" href="index.html">
                <img
                  loading="lazy"
                  src="assets/images/site_logo/site_logo_colored.svg"
                  alt="ICO Site Logo"
                />
              </a>
            </div>
          </div>
          <div className="col-lg-6 col-2">
            <nav className="main_menu navbar navbar-expand-lg">
              <div
                className="main_menu_inner collapse navbar-collapse justify-content-center"
                id="main_menu_dropdown"
              >
                <ul className="main_menu_list unordered_list text-uppercase">
                  <li className="dropdown ">
                    <a
                      className="nav-link"
                      href="#"
                      id="homes_submenu"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <span className="nav_link_label" data-text="Home">
                        Home
                      </span>
                      <span className="nav_link_icon">
                        <i className="fa-solid fa-angle-down" />
                      </span>
                    </a>
                    <ul
                      className="dropdown-menu"
                      aria-labelledby="homes_submenu"
                    >
                      <li className="active">
                        <a className="dropdown-item" href="index_ico.html">
                          <span className="nav_link_label">Ginox ICO</span>
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="index_memecoin.html">
                          <span className="nav_link_label">Memecoin</span>
                        </a>
                      </li>
                      <li>
                        <a className="dropdown-item" href="index_pepecoin.html">
                          <span className="nav_link_label">Pepecoin</span>
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a
                      className="nav-link scrollspy_btn"
                      href="#id_ico_about_section"
                    >
                      <span className="nav_link_label" data-text="About ICO">
                        About ICO
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      className="nav-link scrollspy_btn"
                      href="#id_ico_service_section"
                    >
                      <span className="nav_link_label" data-text="Features">
                        Features
                      </span>
                    </a>
                  </li>
                  <li className="dropdown">
                    <a
                      className="nav-link"
                      href="#"
                      id="help_submenu"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <span className="nav_link_label" data-text="Help">
                        Help
                      </span>
                      <span className="nav_link_icon">
                        <i className="fa-solid fa-angle-down" />
                      </span>
                    </a>
                    <ul
                      className="dropdown-menu"
                      aria-labelledby="help_submenu"
                    >
                      <li>
                        <a
                          className="dropdown-item scrollspy_btn"
                          href="#id_ico_roadmap_section"
                        >
                          <span className="nav_link_label">Roadmap</span>
                        </a>
                      </li>
                      <li className="dropdown">
                        <a
                          className="dropdown-item"
                          href="#"
                          id="blog_submenu"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <span className="nav_link_label" data-text="Blog">
                            Blog
                          </span>
                          <span className="nav_link_icon">
                            <i className="fa-solid fa-angle-right" />
                          </span>
                        </a>
                        <ul
                          className="dropdown-menu"
                          aria-labelledby="blog_submenu"
                        >
                          <li>
                            <a className="dropdown-item" href="blog.html">
                              <span className="nav_link_label">Blogs</span>
                            </a>
                          </li>
                          <li>
                            <a
                              className="dropdown-item"
                              href="blog_details.html"
                            >
                              <span className="nav_link_label">
                                Blog Details
                              </span>
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li>
                        <a className="dropdown-item" href="contact.html">
                          <span className="nav_link_label">Help Center</span>
                        </a>
                      </li>
                      <li className="dropdown">
                        <a
                          className="dropdown-item"
                          href="#"
                          id="register_submenu"
                          role="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <span className="nav_link_label" data-text="Blog">
                            My Account
                          </span>
                          <span className="nav_link_icon">
                            <i className="fa-solid fa-angle-right" />
                          </span>
                        </a>
                        <ul
                          className="dropdown-menu"
                          aria-labelledby="register_submenu"
                        >
                          <li>
                            <a className="dropdown-item" href="sign_in.html">
                              <span className="nav_link_label">Sign In</span>
                            </a>
                          </li>
                          <li>
                            <a className="dropdown-item" href="sign_up.html">
                              <span className="nav_link_label">Sign Up</span>
                            </a>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a className="nav-link" href="contact.html">
                      <span className="nav_link_label" data-text="Contact">
                        Contact
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
          <div className="col-lg-3 col-5">
            <ul className="btns_group unordered_list p-0 justify-content-end">
              <li className="d-lg-none">
                <button
                  className="mobile_menu_btn"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#main_menu_dropdown"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <i className="far fa-bars" />
                </button>
              </li>
              <li>
                <a className="ico_btn_outline" href="sign_in.html">
                  <span className="btn_icon">
                    <i className="fa-solid fa-user" />
                  </span>
                  <span className="btn_label">Login</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </header>
  {/* Site Header - End
================================================== */}
</>

    </>
  )
}

export default Navbar