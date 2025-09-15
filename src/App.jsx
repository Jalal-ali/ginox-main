import React from 'react'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
      <div class="page_wrapper">
        <Navbar />
          {/* Main Body - Start
      ==================================================  */}
      <main class="page_content">

        {/* Hero Section - Start
  ================================================== */}
        <section
          className="ico_hero_section section_decoration text-center"
          style={{
            backgroundImage:
              'url("assets/images/shapes/shape_net_ico_hero_section_bg.svg")'
          }}
        >
          <div className="container">
            <h1 className="hero_title" data-aos="fade-up" data-aos-duration={800}>
              ICO Token Sale at a Glance
            </h1>
            <ul
              className="btns_group unordered_list justify-content-center p-0"
              data-aos="fade-up"
              data-aos-duration={800}
              data-aos-delay={100}
            >
              <li>
                <a className="ico_creative_btn" href="#!">
                  <span className="btn_wrapper">
                    <span className="btn_icon_left">
                      <small className="dot_top" />
                      <small className="dot_bottom" />
                      <svg
                        className="icon_arrow_left"
                        viewBox="0 0 28 23"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M13.4106 20.8083L5.36673 12.6878C5.26033 12.5804 5.11542 12.52 4.96423 12.52H1.84503C1.34158 12.52 1.08822 13.1276 1.44252 13.4852L9.48642 21.6057C9.59281 21.7131 9.73773 21.7736 9.88892 21.7736H13.0081C13.5116 21.7736 13.7649 21.166 13.4106 20.8083Z" />
                        <path d="M12.6803 9.57324H24.71C25.7116 9.57324 26.5234 10.3851 26.5234 11.3866C26.5234 12.3882 25.7116 13.2 24.71 13.2H12.6803C11.6788 13.2 10.8669 12.3882 10.8669 11.3866C10.8669 10.3851 11.6788 9.57324 12.6803 9.57324Z" />
                        <path d="M1.44252 9.28834L9.48641 1.16784C9.59281 1.06043 9.73772 1 9.88891 1H13.0081C13.5116 1 13.7649 1.60758 13.4106 1.96525L5.36672 10.0858C5.26033 10.1932 5.11541 10.2536 4.96422 10.2536H1.84502C1.34158 10.2536 1.08822 9.64601 1.44252 9.28834Z" />
                      </svg>
                    </span>
                    <span className="btn_label">Purchase a Token</span>
                    <span className="btn_icon_right">
                      <small className="dot_top" />
                      <small className="dot_bottom" />
                      <svg
                        className="icon_arrow_right"
                        viewBox="0 0 27 23"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M13.6558 2.19168L21.6997 10.3122C21.8061 10.4196 21.951 10.48 22.1022 10.48H25.2214C25.7248 10.48 25.9782 9.87238 25.6239 9.51478L17.58 1.39428C17.4736 1.28688 17.3287 1.22638 17.1775 1.22638H14.0583C13.5548 1.22638 13.3015 1.83398 13.6558 2.19168Z" />
                        <path d="M14.3861 13.4268H2.35637C1.35486 13.4268 0.542969 12.6149 0.542969 11.6134C0.542969 10.6118 1.35486 9.79996 2.35637 9.79996H14.3861C15.3876 9.79996 16.1995 10.6118 16.1995 11.6134C16.1995 12.6149 15.3876 13.4268 14.3861 13.4268Z" />
                        <path d="M25.6239 13.7117L17.58 21.8322C17.4736 21.9396 17.3287 22 17.1775 22H14.0583C13.5548 22 13.3015 21.3924 13.6558 21.0347L21.6997 12.9142C21.8061 12.8068 21.951 12.7464 22.1022 12.7464H25.2214C25.7248 12.7464 25.9782 13.354 25.6239 13.7117Z" />
                      </svg>
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a className="ico_creative_btn" href="#!">
                  <span className="btn_wrapper">
                    <span className="btn_icon_left">
                      <small className="dot_top" />
                      <small className="dot_bottom" />
                      <svg
                        className="icon_arrow_left"
                        viewBox="0 0 28 23"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M13.4106 20.8083L5.36673 12.6878C5.26033 12.5804 5.11542 12.52 4.96423 12.52H1.84503C1.34158 12.52 1.08822 13.1276 1.44252 13.4852L9.48642 21.6057C9.59281 21.7131 9.73773 21.7736 9.88892 21.7736H13.0081C13.5116 21.7736 13.7649 21.166 13.4106 20.8083Z" />
                        <path d="M12.6803 9.57324H24.71C25.7116 9.57324 26.5234 10.3851 26.5234 11.3866C26.5234 12.3882 25.7116 13.2 24.71 13.2H12.6803C11.6788 13.2 10.8669 12.3882 10.8669 11.3866C10.8669 10.3851 11.6788 9.57324 12.6803 9.57324Z" />
                        <path d="M1.44252 9.28834L9.48641 1.16784C9.59281 1.06043 9.73772 1 9.88891 1H13.0081C13.5116 1 13.7649 1.60758 13.4106 1.96525L5.36672 10.0858C5.26033 10.1932 5.11541 10.2536 4.96422 10.2536H1.84502C1.34158 10.2536 1.08822 9.64601 1.44252 9.28834Z" />
                      </svg>
                    </span>
                    <span className="btn_label">Read Documents</span>
                    <span className="btn_icon_right">
                      <small className="dot_top" />
                      <small className="dot_bottom" />
                      <svg
                        className="icon_arrow_right"
                        viewBox="0 0 27 23"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M13.6558 2.19168L21.6997 10.3122C21.8061 10.4196 21.951 10.48 22.1022 10.48H25.2214C25.7248 10.48 25.9782 9.87238 25.6239 9.51478L17.58 1.39428C17.4736 1.28688 17.3287 1.22638 17.1775 1.22638H14.0583C13.5548 1.22638 13.3015 1.83398 13.6558 2.19168Z" />
                        <path d="M14.3861 13.4268H2.35637C1.35486 13.4268 0.542969 12.6149 0.542969 11.6134C0.542969 10.6118 1.35486 9.79996 2.35637 9.79996H14.3861C15.3876 9.79996 16.1995 10.6118 16.1995 11.6134C16.1995 12.6149 15.3876 13.4268 14.3861 13.4268Z" />
                        <path d="M25.6239 13.7117L17.58 21.8322C17.4736 21.9396 17.3287 22 17.1775 22H14.0583C13.5548 22 13.3015 21.3924 13.6558 21.0347L21.6997 12.9142C21.8061 12.8068 21.951 12.7464 22.1022 12.7464H25.2214C25.7248 12.7464 25.9782 13.354 25.6239 13.7117Z" />
                      </svg>
                    </span>
                  </span>
                </a>
              </li>
            </ul>
            <div data-aos="fade-up" data-aos-duration={600} data-aos-delay={200}>
              <div className="ico_countdown_progress_box">
                <div className="ico_heading_block text-center mb-0">
                  <h2 className="highlight_title mb-0">Start buy Ginox now!</h2>
                </div>
                <ul
                  className="countdown_timer_block unordered_list justify-content-center"
                  data-countdown="2026/3/24"
                  style={{
                    backgroundImage:
                      'url("assets/images/shapes/shape_bg_ico_countdown.svg")'
                  }}
                />
                <div className="ico_progress">
                  <ul className="progress_range_step unordered_list justify-content-between">
                    <li>Soft Cap: $1.75m</li>
                    <li>Hard Cap: $4.75m</li>
                    <li>Bonus</li>
                  </ul>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      aria-valuenow={80}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    />
                  </div>
                  <ul className="progress_value unordered_list justify-content-between">
                    <li>Minimum Purchase: 200 ICOX</li>
                    <li>Raised so far: $1,830,985</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* <div class="shape_bottom">
      <img src="assets/images/shapes/shape_ico_hero_section_bottom.svg" alt="Bottom Line Shape">
    </div> */}
          {/* <div class="decoration_item shape_globe">
      <img src="assets/images/shapes/shape_globe.webp" alt="Shape Globe">
    </div>
    <div class="decoration_item shape_coin">
      <img src="assets/images/shapes/shape_coin.webp" alt="Shape Coin">
    </div> */}
        </section>
        {/* Hero Section - End
  ================================================== */}
        {/* Partner Section - Start
  ================================================== */}
        <section className="partner_section">
          <div className="container">
            <div className="ico_heading_block text-center">
              <h2
                className="highlight_title mb-0"
                data-aos="fade-up"
                data-aos-duration={600}
              >
                Our top Partner
              </h2>
            </div>
            <div
              className="partner_logo_carousel z-2 position-relative"
              data-aos="fade-up"
              data-aos-duration={600}
              data-aos-delay={200}
            >
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_1.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_2.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_3.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_4.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_5.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_6.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_7.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_1.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_2.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_3.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_4.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_5.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_6.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_7.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
                <div className="swiper-slide">
                  <div className="ico_partner_logo">
                    <a className="logo_wrap" href="#!">
                      <img
                        src="assets/images/partners/partner_logo_2.svg"
                        alt="Partner Logo"
                      />
                      <span className="dot_1" />
                      <span className="dot_2" />
                      <span className="dot_3" />
                      <span className="dot_4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Partner Section - End
  ================================================== */}
        {/* About Section - Start
  ================================================== */}
        <section
          id="id_ico_about_section"
          className="ico_about_section section_space pb-0 section_decoration"
        >
          <div className="container">
            <div className="row justify-content-lg-between">
              <div className="col-lg-6">
                <div
                  className="ico_heading_block"
                  data-aos="fade-up"
                  data-aos-duration={600}
                >
                  <h2 className="heading_text mb-0">Introducing Ginox ICO</h2>
                </div>
                <ul className="about_ico_block unordered_list_block">
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={100}>
                    <h3 className="title_text">What is an Ginox ICO?</h3>
                    <p className="info_description mb-0">
                      Ginox is a decentralized digital currency enabling peer-to-peer
                      transactions without intermediaries. Introduced in 2022 by
                      Satoshi Nakamoto, it is the first cryptocurrency, known for
                      secure and borderless exchanges.
                    </p>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={200}>
                    <h3 className="title_text">Why it’s need?</h3>
                    <p className="info_description mb-0">
                      Ginox is needed to provide a decentralized alternative to
                      traditional financial systems. It allows secure, transparent,
                      and borderless transactions without relying on banks or
                      governments. This empowers individuals with financial freedom,
                    </p>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={300}>
                    <h3 className="title_text">Why wealth?</h3>
                    <p className="info_description mb-0">
                      Ginox is considered a form of wealth due to its scarcity,
                      decentralization, and potential for long-term value growth. Its
                      limited supply (21 million coins) makes it a store of value,
                      while its global accessibility offers financial independence.
                    </p>
                  </li>
                </ul>
              </div>
              <div className="col-lg-5 d-lg-flex flex-lg-column-reverse">
                <ul className="about_ico_block unordered_list_block">
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={100}>
                    <h3 className="title_text">Market Opportunity</h3>
                    <p className="info_description mb-0">
                      Ginox's market opportunity stems from its growing adoption as a
                      digital asset and payment method. As interest from investors,
                      businesses, and institutions increases, It’s finance and retail
                      is expanding, boosting its value and utility.
                    </p>
                  </li>
                </ul>
                <div className="ico_about_image text-center">
                  <div className="ripple_shape mb-lg-5">
                    <svg
                      viewBox="0 0 501 455"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M500.5 227.5C500.5 352.824 388.618 454.5 250.5 454.5C112.382 454.5 0.5 352.824 0.5 227.5C0.5 102.176 112.382 0.5 250.5 0.5C388.618 0.5 500.5 102.176 500.5 227.5Z"
                        stroke="url(#sro_paint0)"
                      />
                      <path
                        d="M463.5 247.5C463.5 361.81 368.15 454.5 250.5 454.5C132.85 454.5 37.5 361.81 37.5 247.5C37.5 133.19 132.85 40.5 250.5 40.5C368.15 40.5 463.5 133.19 463.5 247.5Z"
                        stroke="url(#sro_paint1)"
                      />
                      <path
                        d="M425.5 268C425.5 371.031 347.12 454.5 250.5 454.5C153.88 454.5 75.5 371.031 75.5 268C75.5 164.969 153.88 81.5 250.5 81.5C347.12 81.5 425.5 164.969 425.5 268Z"
                        stroke="url(#sro_paint2)"
                      />
                      <path
                        d="M379.5 268C379.5 343.97 321.715 405.5 250.5 405.5C179.285 405.5 121.5 343.97 121.5 268C121.5 192.03 179.285 130.5 250.5 130.5C321.715 130.5 379.5 192.03 379.5 268Z"
                        stroke="url(#sro_paint3)"
                      />
                      <defs>
                        <linearGradient
                          id="sro_paint0"
                          x1="250.5"
                          y1={0}
                          x2="250.5"
                          y2={455}
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset={0} stopColor="#2A246D" />
                          <stop offset={1} stopColor="#2A246D" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient
                          id="sro_paint1"
                          x1="250.5"
                          y1={40}
                          x2="250.5"
                          y2={455}
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset={0} stopColor="#2A246D" />
                          <stop offset={1} stopColor="#2A246D" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient
                          id="sro_paint2"
                          x1="250.5"
                          y1={81}
                          x2="250.5"
                          y2={455}
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset={0} stopColor="#2A246D" />
                          <stop offset={1} stopColor="#2A246D" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient
                          id="sro_paint3"
                          x1="250.5"
                          y1={130}
                          x2="250.5"
                          y2={406}
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset={0} stopColor="#2A246D" />
                          <stop offset={1} stopColor="#2A246D" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                  <div className="coin_image">
                    <img
                      src="assets/images/about/about_image.svg"
                      alt="About Image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="decoration_item shape_shadow_1">
            <img
              src="assets/images/shapes/shape_poligon.svg"
              alt="Shape Color Shadow"
            />
          </div>
          <div className="decoration_item shape_shadow_2">
            <img
              src="assets/images/shapes/shape_poligon.svg"
              alt="Shape Color Shadow"
            />
          </div>
        </section>
        {/* About Section - End
  ================================================== */}
        {/* Problem and Solution Section - Start
  ================================================== */}
        <section className="problem_solution_section section_space pb-0">
          <div className="container">
            <div
              className="ico_heading_block text-center"
              data-aos="fade-up"
              data-aos-duration={600}
            >
              <h2 className="heading_text mb-0">Ginox ICO Problem &amp; Solution</h2>
            </div>
            <div
              className="ico_problem_solution_table"
              data-aos="fade-up"
              data-aos-duration={600}
              data-aos-delay={100}
            >
              <div className="column_wrapper">
                <div className="column_problem">
                  <h3 className="heading_text">
                    <span className="icon">
                      <img
                        src="assets/icons/icon_man_question.svg"
                        alt="Icon Man With Question"
                      />
                    </span>
                    <span className="text">ICO Problem</span>
                  </h3>
                  <ul className="iconlist_block unordered_list_block">
                    <li>
                      <span className="iconlist_icon">
                        <img src="assets/icons/icon_check.svg" alt="Icon Check" />
                      </span>
                      <span className="iconlist_label">
                        Identify the Issue.
                        <small className="iconlist_info">
                          We ensure transparency with clear updates.
                        </small>
                      </span>
                    </li>
                    <li>
                      <span className="iconlist_icon">
                        <img src="assets/icons/icon_check.svg" alt="Icon Check" />
                      </span>
                      <span className="iconlist_label">
                        Impact of the Problem.
                        <small className="iconlist_info">
                          The Problem in an ICO attracts investor confidence.
                        </small>
                      </span>
                    </li>
                    <li>
                      <span className="iconlist_icon">
                        <img src="assets/icons/icon_check.svg" alt="Icon Check" />
                      </span>
                      <span className="iconlist_label">
                        Reduced Investment.
                        <small className="iconlist_info">
                          Less trust means fewer investments.
                        </small>
                      </span>
                    </li>
                    <li>
                      <span className="iconlist_icon">
                        <img src="assets/icons/icon_check.svg" alt="Icon Check" />
                      </span>
                      <span className="iconlist_label">
                        Scaling and Absolete Tool.
                        <small className="iconlist_info">
                          Limited scalability hinders growth and expansion.
                        </small>
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="column_solution">
                  <h3 className="heading_text">
                    <span className="icon">
                      <img src="assets/icons/icon_bulb.svg" alt="Icon Bulb" />
                    </span>
                    <span className="text">ICO Solution</span>
                  </h3>
                  <ul className="iconlist_block unordered_list_block">
                    <li>
                      <span className="iconlist_icon">
                        <img src="assets/icons/icon_check.svg" alt="Icon Check" />
                      </span>
                      <span className="iconlist_label">
                        Introduce the Project and Token.
                        <small className="iconlist_info">
                          Our ICO Vision building a Decentralized Ad Network.
                        </small>
                      </span>
                    </li>
                    <li>
                      <span className="iconlist_icon">
                        <img src="assets/icons/icon_check.svg" alt="Icon Check" />
                      </span>
                      <span className="iconlist_label">
                        Key Features or Innovations.
                        <small className="iconlist_info">
                          Advanced tech, top security, and smooth scalability.
                        </small>
                      </span>
                    </li>
                    <li>
                      <span className="iconlist_icon">
                        <img src="assets/icons/icon_check.svg" alt="Icon Check" />
                      </span>
                      <span className="iconlist_label">
                        Benefits to Users and Investors.
                        <small className="iconlist_info">
                          Transparency, security, and growth potential.
                        </small>
                      </span>
                    </li>
                    <li>
                      <span className="iconlist_icon">
                        <img src="assets/icons/icon_check.svg" alt="Icon Check" />
                      </span>
                      <span className="iconlist_label">
                        Global Single-Platform.
                        <small className="iconlist_info">
                          Seamless access and transactions worldwide.
                        </small>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Problem and Solution Section - End
  ================================================== */}
        {/* Ico Feature Section - Start
  ================================================== */}
        <section className="ico_feature_section section_space section_decoration">
          <div className="container">
            <div className="row justify-content-lg-between">
              <div className="col-lg-5">
                <div
                  className="ico_heading_block"
                  data-aos="fade-up"
                  data-aos-duration={600}
                >
                  <h2 className="heading_text mb-0">
                    Why Ginox is Worth Buying Today?
                  </h2>
                </div>
                <ul className="ico_features_group unordered_list_block">
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={100}>
                    <div className="ico_iconbox_icon_left">
                      <div className="iconbox_icon">
                        <img src="assets/icons/icon_dollar.svg" alt="Icon Dollar" />
                      </div>
                      <div className="iconbox_info">
                        <h3 className="iconbox_title">Expected Investment Value</h3>
                        <p className="iconbox_description mb-0">
                          180,000 $ ROI = 360%
                        </p>
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={200}>
                    <div className="ico_iconbox_icon_left">
                      <div className="iconbox_icon">
                        <img src="assets/icons/icon_chart.svg" alt="Icon Chart" />
                      </div>
                      <div className="iconbox_info">
                        <h3 className="iconbox_title">Expected Investment Value</h3>
                        <p className="iconbox_description mb-0">
                          180,000 $ ROI = 360%
                        </p>
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={300}>
                    <div className="ico_iconbox_icon_left">
                      <div className="iconbox_icon">
                        <img src="assets/icons/icon_gift.svg" alt="Icon Gift" />
                      </div>
                      <div className="iconbox_info">
                        <h3 className="iconbox_title">Expected Investment Value</h3>
                        <p className="iconbox_description mb-0">
                          180,000 $ ROI = 360%
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="col-lg-6">
                <ul
                  className="ico_investment_value unordered_list justify-content-md-between"
                  data-aos="fade-up"
                  data-aos-duration={600}
                >
                  <li>
                    <h4 className="heading_text">Amount invested</h4>
                    <div className="investment_value">
                      <span className="odometer" data-count={60000}>
                        0
                      </span>
                      <span>$</span>
                    </div>
                  </li>
                  <li>
                    <h4 className="heading_text">Quantity Ginox</h4>
                    <div className="investment_value">
                      <span className="odometer" data-count={600000}>
                        0
                      </span>
                      <span>Ginox</span>
                    </div>
                  </li>
                </ul>
                <div
                  className="ico_coin_purchase_price"
                  data-aos="fade-up"
                  data-aos-duration={600}
                  data-aos-delay={100}
                >
                  <p className="purchase_price_rate mb-0 text-secondary">
                    Purchase Price Ginox <strong>0.166$</strong>
                  </p>
                  <div className="chart_image">
                    <img
                      src="assets/images/shapes/shape_chart.svg"
                      alt="Shape Chart"
                    />
                  </div>
                  <div className="live_values">
                    <span>100$</span>
                    <span>100.000$</span>
                  </div>
                </div>
                <div
                  className="ico_calculation_range"
                  data-aos="fade-up"
                  data-aos-duration={600}
                  data-aos-delay={200}
                >
                  <div className="live_values">
                    <span>Calculation Time</span>
                    <span>Q3 2025</span>
                  </div>
                  <div className="range_image">
                    <img
                      src="assets/images/shapes/shape_range.svg"
                      alt="Shape Range"
                    />
                  </div>
                  <div className="live_values">
                    <span>100$</span>
                    <span>100.000$</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="decoration_item shape_shadow_1">
            <img
              src="assets/images/shapes/shape_poligon.svg"
              alt="Shape Color Shadow"
            />
          </div>
          <div className="decoration_item shape_shadow_2">
            <img
              src="assets/images/shapes/shape_poligon.svg"
              alt="Shape Color Shadow"
            />
          </div>
        </section>
        {/* Ico Feature Section - End
  ================================================== */}
        {/* Service Section - Start
  ================================================== */}
        <section
          id="id_ico_service_section"
          className="ico_service_section section_space pb-0 section_decoration section_shadow_top"
        >
          <div className="decoration_item shape_divider_1">
            {/* <img src="assets/images/shapes/shape_section_divider_1.png" alt="Shape Divider"> */}
            <img
              src="assets/images/shapes/shape_section_divider_0.png"
              alt="Shape Divider"
            />
          </div>
          <div className="container">
            <div
              className="ico_heading_block text-center mt-lg-4"
              data-aos="fade-up"
              data-aos-duration={600}
            >
              <h2 className="heading_text mb-0">Why You Choose Ginox?</h2>
            </div>
            <div className="row m-lg-0 justify-content-center">
              <div
                className="col-lg-4 p-lg-0"
                data-aos="fade-up"
                data-aos-duration={600}
                data-aos-delay={100}
              >
                <div className="ico_service_image">
                  <img
                    src="assets/images/services/ico_service_image.webp"
                    alt="ICO Service Icon"
                  />
                </div>
              </div>
              <div
                className="col-lg-4 p-lg-0 order-lg-first"
                data-aos="fade-up"
                data-aos-duration={600}
                data-aos-delay={200}
              >
                <div className="ico_iconbox_block">
                  <div className="iconbox_icon">
                    <img src="assets/icons/icon_dollar_2.svg" alt="Icon Dollar" />
                  </div>
                  <div className="iconbox_info">
                    <h3 className="iconbox_title">Universal ATM</h3>
                    <p className="iconbox_description mb-0">
                      ATM for stable currency unicast any other currencies.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-4 p-lg-0"
                data-aos="fade-up"
                data-aos-duration={600}
                data-aos-delay={300}
              >
                <div className="ico_iconbox_block">
                  <div className="iconbox_icon">
                    <img
                      src="assets/icons/icon_bank_building.svg"
                      alt="Icon Bank Building"
                    />
                  </div>
                  <div className="iconbox_info">
                    <h3 className="iconbox_title">Smart Banking Branch</h3>
                    <p className="iconbox_description mb-0">
                      kyc handles lender negotiation or insurance procedures.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-4 p-lg-0"
                data-aos="fade-up"
                data-aos-duration={600}
                data-aos-delay={400}
              >
                <div className="ico_iconbox_block">
                  <div className="iconbox_icon">
                    <img src="assets/icons/icon_scan.svg" alt="Icon Scan" />
                  </div>
                  <div className="iconbox_info">
                    <h3 className="iconbox_title">Automation</h3>
                    <p className="iconbox_description mb-0">
                      Payment of invoices, create, deposited or integration for
                      betting offices.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-4 p-lg-0"
                data-aos="fade-up"
                data-aos-duration={600}
                data-aos-delay={500}
              >
                <div className="ico_iconbox_block">
                  <div className="iconbox_icon">
                    <img
                      src="assets/images/services/icon_pinpoint.png"
                      alt="Icon Pinpoint"
                    />
                  </div>
                  <div className="iconbox_info">
                    <h3 className="iconbox_title">Decentralization</h3>
                    <p className="iconbox_description mb-0">
                      All transactions are in a blockchain, each machine is a network
                      builder.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="decoration_item shape_shadow_1">
            <img
              src="assets/images/shapes/shape_poligon.svg"
              alt="Shape Color Shadow"
            />
          </div>
          <div className="decoration_item shape_shadow_2">
            <img
              src="assets/images/shapes/shape_poligon.svg"
              alt="Shape Color Shadow"
            />
          </div>
        </section>
        {/* Service Section - End
  ================================================== */}
        {/* Tokenomics Section - Start
  ================================================== */}
        <section
          id="id_ico_tokenomics_section"
          className="ico_tokenomics_section section_space pb-0"
        >
          <div className="container">
            <div
              className="ico_heading_block text-center"
              data-aos="fade-up"
              data-aos-duration={600}
            >
              <h2 className="heading_text mb-0">Ginox Tokenomics</h2>
            </div>
            <div className="row align-items-center">
              <div className="col-lg-4 position-relative z-1">
                <ul className="tokenomics_block unordered_list_block">
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={100}>
                    <div className="percent">15%</div>
                    <div className="info">
                      <h4 className="heading_text">Presale</h4>
                      <div className="value">
                        [
                        <span className="odometer" data-count={1200000000}>
                          0
                        </span>
                        <span>$</span>]
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={200}>
                    <div className="percent">22%</div>
                    <div className="info">
                      <h4 className="heading_text">CEX &amp; DEX Liquidity</h4>
                      <div className="value">
                        [
                        <span className="odometer" data-count={1200000000}>
                          0
                        </span>
                        <span>$</span>]
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={300}>
                    <div className="percent">13%</div>
                    <div className="info">
                      <h4 className="heading_text">Team</h4>
                      <div className="value">
                        [
                        <span className="odometer" data-count={1200000000}>
                          0
                        </span>
                        <span>$</span>]
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={400}>
                    <div className="percent">12%</div>
                    <div className="info">
                      <h4 className="heading_text">Community Incentives</h4>
                      <div className="value">
                        [
                        <span className="odometer" data-count={1200000000}>
                          0
                        </span>
                        <span>$</span>]
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={500}>
                    <div className="percent">10%</div>
                    <div className="info">
                      <h4 className="heading_text">Marketing</h4>
                      <div className="value">
                        [
                        <span className="odometer" data-count={1200000000}>
                          0
                        </span>
                        <span>$</span>]
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={600}>
                    <div className="percent">28%</div>
                    <div className="info">
                      <h4 className="heading_text">Treasury and Ecosystem Growth</h4>
                      <div className="value">
                        [
                        <span className="odometer" data-count={1200000000}>
                          0
                        </span>
                        <span>$</span>]
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="col-lg-4">
                <div className="icon_coins_image">
                  <img
                    src="assets/images/shapes/ico_coins_image.svg"
                    alt="ICO Coin Image"
                  />
                </div>
              </div>
              <div className="col-lg-4 position-relative z-1">
                <ul className="ico_features_group unordered_list_block">
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={100}>
                    <div className="ico_iconbox_icon_left">
                      <div className="iconbox_icon">
                        <img
                          src="assets/icons/icon_token_supply.svg"
                          alt="Icon Token Supply"
                        />
                      </div>
                      <div className="iconbox_info">
                        <h3 className="iconbox_title">Total Token Supply</h3>
                        <p className="iconbox_description mb-0">8.000.000.000 $</p>
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={200}>
                    <div className="ico_iconbox_icon_left">
                      <div className="iconbox_icon">
                        <img
                          src="assets/icons/icon_token_network.svg"
                          alt="Icon Token Network"
                        />
                      </div>
                      <div className="iconbox_info">
                        <h3 className="iconbox_title">Token Network</h3>
                        <p className="iconbox_description mb-0">ERC-20$</p>
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={300}>
                    <div className="ico_iconbox_icon_left">
                      <div className="iconbox_icon">
                        <img
                          src="assets/icons/icon_estimated_launch_price.svg"
                          alt="Icon Estimated Launch Price"
                        />
                      </div>
                      <div className="iconbox_info">
                        <h3 className="iconbox_title">Estimated Launch price</h3>
                        <p className="iconbox_description mb-0">0.20$</p>
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={600} data-aos-delay={400}>
                    <div className="ico_iconbox_icon_left">
                      <div className="iconbox_icon">
                        <img
                          src="assets/icons/icon_expected_ripple_price.svg"
                          alt="Icon Expected Ripple Price"
                        />
                      </div>
                      <div className="iconbox_info">
                        <h3 className="iconbox_title">Expected Ripple price</h3>
                        <p className="iconbox_description mb-0">0.80 $</p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div
              className="btns_group pb-0 justify-content-center"
              data-aos="fade-up"
              data-aos-duration={600}
            >
              <a className="ico_creative_btn" href="#!">
                <span className="btn_wrapper">
                  <span className="btn_icon_left">
                    <small className="dot_top" />
                    <small className="dot_bottom" />
                    <svg
                      className="icon_arrow_left"
                      viewBox="0 0 28 23"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M13.4106 20.8083L5.36673 12.6878C5.26033 12.5804 5.11542 12.52 4.96423 12.52H1.84503C1.34158 12.52 1.08822 13.1276 1.44252 13.4852L9.48642 21.6057C9.59281 21.7131 9.73773 21.7736 9.88892 21.7736H13.0081C13.5116 21.7736 13.7649 21.166 13.4106 20.8083Z" />
                      <path d="M12.6803 9.57324H24.71C25.7116 9.57324 26.5234 10.3851 26.5234 11.3866C26.5234 12.3882 25.7116 13.2 24.71 13.2H12.6803C11.6788 13.2 10.8669 12.3882 10.8669 11.3866C10.8669 10.3851 11.6788 9.57324 12.6803 9.57324Z" />
                      <path d="M1.44252 9.28834L9.48641 1.16784C9.59281 1.06043 9.73772 1 9.88891 1H13.0081C13.5116 1 13.7649 1.60758 13.4106 1.96525L5.36672 10.0858C5.26033 10.1932 5.11541 10.2536 4.96422 10.2536H1.84502C1.34158 10.2536 1.08822 9.64601 1.44252 9.28834Z" />
                    </svg>
                  </span>
                  <span className="btn_label">Purchase a Token</span>
                  <span className="btn_icon_right">
                    <small className="dot_top" />
                    <small className="dot_bottom" />
                    <svg
                      className="icon_arrow_right"
                      viewBox="0 0 27 23"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M13.6558 2.19168L21.6997 10.3122C21.8061 10.4196 21.951 10.48 22.1022 10.48H25.2214C25.7248 10.48 25.9782 9.87238 25.6239 9.51478L17.58 1.39428C17.4736 1.28688 17.3287 1.22638 17.1775 1.22638H14.0583C13.5548 1.22638 13.3015 1.83398 13.6558 2.19168Z" />
                      <path d="M14.3861 13.4268H2.35637C1.35486 13.4268 0.542969 12.6149 0.542969 11.6134C0.542969 10.6118 1.35486 9.79996 2.35637 9.79996H14.3861C15.3876 9.79996 16.1995 10.6118 16.1995 11.6134C16.1995 12.6149 15.3876 13.4268 14.3861 13.4268Z" />
                      <path d="M25.6239 13.7117L17.58 21.8322C17.4736 21.9396 17.3287 22 17.1775 22H14.0583C13.5548 22 13.3015 21.3924 13.6558 21.0347L21.6997 12.9142C21.8061 12.8068 21.951 12.7464 22.1022 12.7464H25.2214C25.7248 12.7464 25.9782 13.354 25.6239 13.7117Z" />
                    </svg>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </section>
        {/* Tokenomics Section - End
  ================================================== */}
        {/* ICO Roadmap Section - Start
  ================================================== */}
        <section
          id="id_ico_roadmap_section"
          className="ico_roadmap_section section_space mt-lg-5 section_decoration"
        >
          <div className="container">
            <div
              className="ico_heading_block text-center mt-lg-5 pt-lg-5"
              data-aos="fade-up"
              data-aos-duration={600}
            >
              <h2 className="heading_text mb-0">Roadmap</h2>
            </div>
            <div
              className="ico_roadmap_flexbox"
              data-aos="fade-up"
              data-aos-duration={600}
              data-aos-delay={100}
            >
              <div className="roadmap_block">
                <div className="badge">Q1 - 2024</div>
                <h3 className="heading_text">Concept &amp; Planning</h3>
                <ul className="iconlist_block unordered_list_block">
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Conduct in-depth analysis to identify market opportunities and
                      challenges.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Develop a clear and innovative concept tailored to industry
                      needs.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Prepare a comprehensive document detailing the project’s vision,
                      goals, and tokenomics.
                    </span>
                  </li>
                </ul>
                <div className="hover_shape">
                  <img
                    src="assets/images/shapes/shape_circle_1.webp"
                    alt="Shape Circle"
                  />
                </div>
              </div>
              <div className="roadmap_block">
                <div className="badge">Q2 - 2024</div>
                <h3 className="heading_text">Community Building</h3>
                <ul className="iconlist_block unordered_list_block">
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Connect with potential investors and users to create awareness.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Leverage social platforms to grow the community and keep them
                      informed.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Offer rewards and bonuses to early supporters to build trust.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Host AMAs and sessions to engage.
                    </span>
                  </li>
                </ul>
                <div className="hover_shape">
                  <img
                    src="assets/images/shapes/shape_circle_1.webp"
                    alt="Shape Circle"
                  />
                </div>
              </div>
              <div className="roadmap_block">
                <div className="badge">Q3 - Q2 2025</div>
                <h3 className="heading_text">ICO Launch</h3>
                <ul className="iconlist_block unordered_list_block">
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Strong community interest and early investments that build
                      momentum.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Achieving target funding goals during the ICO period, project
                      viability.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Successful listing on major exchanges, increasing liquidity and
                      user access.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Key feature milestones achieved.
                    </span>
                  </li>
                </ul>
                <div className="hover_shape">
                  <img
                    src="assets/images/shapes/shape_circle_1.webp"
                    alt="Shape Circle"
                  />
                </div>
              </div>
              <div className="roadmap_block">
                <div className="badge">Q4 - 2025</div>
                <h3 className="heading_text">Token Distribution</h3>
                <ul className="iconlist_block unordered_list_block">
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Tokens for public sale to investors.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Allocate tokens for the team.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Set aside tokens for future needs.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Tokens will drive community and marketing efforts.
                    </span>
                  </li>
                  <li>
                    <span className="iconlist_icon">
                      <i className="fa-solid fa-circle" />
                    </span>
                    <span className="iconlist_label">
                      Reward participants for promotion.
                    </span>
                  </li>
                </ul>
                <div className="hover_shape">
                  <img
                    src="assets/images/shapes/shape_circle_1.webp"
                    alt="Shape Circle"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="decoration_item shape_divider_1">
            <img
              src="assets/images/shapes/shape_section_divider_2.svg"
              alt="Shape Divider"
            />
          </div>
        </section>
        {/* ICO Roadmap Section - End
  ================================================== */}
        {/* Team Section - Start
  ================================================== */}
        <section
          id="id_ico_team_section"
          className="ico_team_section section_decoration section_shadow_top section_space"
        >
          <div className="decoration_item shape_divider_1">
            <img
              src="assets/images/shapes/shape_section_divider_1.svg"
              alt="Shape Divider"
            />
          </div>
          <div className="container">
            <div
              className="ico_heading_block text-center"
              data-aos="fade-up"
              data-aos-duration={800}
            >
              <h2 className="heading_text mb-0">Active Team &amp; Advisors</h2>
            </div>
            <div
              className="tab_block"
              data-aos="fade-up"
              data-aos-duration={800}
              data-aos-delay={100}
            >
              <div className="d-flex justify-content-center">
                <ul
                  className="nav unordered_list justify-content-md-center"
                  role="tablist"
                >
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link active"
                      data-bs-target="#tab_advisory_team"
                      data-bs-toggle="tab"
                      type="button"
                      role="tab"
                      aria-selected="true"
                    >
                      Advisory Team
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      data-bs-target="#tab_management_team"
                      data-bs-toggle="tab"
                      type="button"
                      role="tab"
                      aria-selected="false"
                    >
                      Management Team
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      data-bs-target="#tab_marketing_team"
                      data-bs-toggle="tab"
                      type="button"
                      role="tab"
                      aria-selected="false"
                    >
                      Marketing Team
                    </button>
                  </li>
                </ul>
              </div>
              <div className="tab-content">
                <div
                  className="tab-pane fade show active"
                  role="tabpanel"
                  id="tab_advisory_team"
                >
                  <div className="row justify-content-center">
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_1.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_1.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Levi Harrison</h3>
                            <span className="team_member_designation mb-0">
                              Compliance Officer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Compliance Officer ensuring regulatory adherence and
                              risk management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Levi Harrison</h4>
                            <span className="team_member_designation mb-0">
                              Compliance Officer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_2.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_2.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Luna Seraphine</h3>
                            <span className="team_member_designation mb-0">
                              Financial Officer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Financial Officer focused on profitability and resource
                              management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Luna Seraphine</h4>
                            <span className="team_member_designation mb-0">
                              Financial Officer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_3.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_3.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Elias Maverick</h3>
                            <span className="team_member_designation mb-0">
                              Founder &amp; CEO
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              A hands on founder who loves building scaling businesses
                              with clients.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Elias Maverick</h4>
                            <span className="team_member_designation mb-0">
                              Founder &amp; CEO
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_4.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_4.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Atticus Graham</h3>
                            <span className="team_member_designation mb-0">
                              Technical Support
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Passionate in seeking solutions for your problems.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Atticus Graham</h4>
                            <span className="team_member_designation mb-0">
                              Technical Support
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_5.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_5.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Amara Noelle</h3>
                            <span className="team_member_designation mb-0">
                              CTO Manager
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              CTO Manager driving tech innovation and overseeing
                              development strategies.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Amara Noelle</h4>
                            <span className="team_member_designation mb-0">
                              CTO Manager
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_6.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_6.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Ethan Mitchell</h3>
                            <span className="team_member_designation mb-0">
                              Blockchain Developer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Blockchain Developer building secure and scalable
                              decentralized solutions.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Ethan Mitchell</h4>
                            <span className="team_member_designation mb-0">
                              Blockchain Developer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_7.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_7.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Aurora Selene</h3>
                            <span className="team_member_designation mb-0">
                              Legal Advisor
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Legal Advisor providing expert guidance on legal matters
                              and risk management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Aurora Selene</h4>
                            <span className="team_member_designation mb-0">
                              Legal Advisor
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_8.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_8.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Orion Maxwell</h3>
                            <span className="team_member_designation mb-0">
                              Project Manager
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Committed to delivering successful projects
                              consistently.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Orion Maxwell</h4>
                            <span className="team_member_designation mb-0">
                              Project Manager
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  role="tabpanel"
                  id="tab_management_team"
                >
                  <div className="row justify-content-center">
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_1.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_1.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Levi Harrison</h3>
                            <span className="team_member_designation mb-0">
                              Compliance Officer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Compliance Officer ensuring regulatory adherence and
                              risk management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Levi Harrison</h4>
                            <span className="team_member_designation mb-0">
                              Compliance Officer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_2.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_2.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Luna Seraphine</h3>
                            <span className="team_member_designation mb-0">
                              Financial Officer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Financial Officer focused on profitability and resource
                              management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Luna Seraphine</h4>
                            <span className="team_member_designation mb-0">
                              Financial Officer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_3.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_3.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Elias Maverick</h3>
                            <span className="team_member_designation mb-0">
                              Founder &amp; CEO
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              A hands on founder who loves building scaling businesses
                              with clients.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Elias Maverick</h4>
                            <span className="team_member_designation mb-0">
                              Founder &amp; CEO
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_4.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_4.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Atticus Graham</h3>
                            <span className="team_member_designation mb-0">
                              Technical Support
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Passionate in seeking solutions for your problems.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Atticus Graham</h4>
                            <span className="team_member_designation mb-0">
                              Technical Support
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_5.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_5.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Amara Noelle</h3>
                            <span className="team_member_designation mb-0">
                              CTO Manager
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              CTO Manager driving tech innovation and overseeing
                              development strategies.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Amara Noelle</h4>
                            <span className="team_member_designation mb-0">
                              CTO Manager
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_6.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_6.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Ethan Mitchell</h3>
                            <span className="team_member_designation mb-0">
                              Blockchain Developer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Blockchain Developer building secure and scalable
                              decentralized solutions.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Ethan Mitchell</h4>
                            <span className="team_member_designation mb-0">
                              Blockchain Developer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_7.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_7.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Aurora Selene</h3>
                            <span className="team_member_designation mb-0">
                              Legal Advisor
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Legal Advisor providing expert guidance on legal matters
                              and risk management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Aurora Selene</h4>
                            <span className="team_member_designation mb-0">
                              Legal Advisor
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_8.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_8.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Orion Maxwell</h3>
                            <span className="team_member_designation mb-0">
                              Project Manager
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Committed to delivering successful projects
                              consistently.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Orion Maxwell</h4>
                            <span className="team_member_designation mb-0">
                              Project Manager
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  role="tabpanel"
                  id="tab_marketing_team"
                >
                  <div className="row justify-content-center">
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_1.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_1.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Levi Harrison</h3>
                            <span className="team_member_designation mb-0">
                              Compliance Officer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Compliance Officer ensuring regulatory adherence and
                              risk management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Levi Harrison</h4>
                            <span className="team_member_designation mb-0">
                              Compliance Officer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_2.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_2.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Luna Seraphine</h3>
                            <span className="team_member_designation mb-0">
                              Financial Officer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Financial Officer focused on profitability and resource
                              management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Luna Seraphine</h4>
                            <span className="team_member_designation mb-0">
                              Financial Officer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_3.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_3.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Elias Maverick</h3>
                            <span className="team_member_designation mb-0">
                              Founder &amp; CEO
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              A hands on founder who loves building scaling businesses
                              with clients.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Elias Maverick</h4>
                            <span className="team_member_designation mb-0">
                              Founder &amp; CEO
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_4.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_4.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Atticus Graham</h3>
                            <span className="team_member_designation mb-0">
                              Technical Support
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Passionate in seeking solutions for your problems.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Atticus Graham</h4>
                            <span className="team_member_designation mb-0">
                              Technical Support
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_5.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_5.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Amara Noelle</h3>
                            <span className="team_member_designation mb-0">
                              CTO Manager
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              CTO Manager driving tech innovation and overseeing
                              development strategies.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Amara Noelle</h4>
                            <span className="team_member_designation mb-0">
                              CTO Manager
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_6.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_6.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Ethan Mitchell</h3>
                            <span className="team_member_designation mb-0">
                              Blockchain Developer
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Blockchain Developer building secure and scalable
                              decentralized solutions.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Ethan Mitchell</h4>
                            <span className="team_member_designation mb-0">
                              Blockchain Developer
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_7.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_7.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Aurora Selene</h3>
                            <span className="team_member_designation mb-0">
                              Legal Advisor
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Legal Advisor providing expert guidance on legal matters
                              and risk management.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Aurora Selene</h4>
                            <span className="team_member_designation mb-0">
                              Legal Advisor
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-6">
                      <div className="ico_team_block">
                        <div className="ico_team_block_inner">
                          <div className="front_side_content">
                            <div
                              className="team_avatar"
                              style={{
                                backgroundImage:
                                  'url("assets/images/shapes/shape_circle_8.svg")'
                              }}
                            >
                              <div className="avatar_wrap">
                                <img
                                  src="assets/images/avatars/avatar_8.webp"
                                  alt="Avatar"
                                />
                              </div>
                            </div>
                            <h3 className="team_member_name">Orion Maxwell</h3>
                            <span className="team_member_designation mb-0">
                              Project Manager
                            </span>
                          </div>
                          <div className="back_side_content">
                            <p className="team_member_description">
                              Committed to delivering successful projects
                              consistently.
                            </p>
                            <ul className="social_block unordered_list justify-content-center">
                              <li>
                                <a href="#!">
                                  <i className="fa-brands fa-linkedin" />
                                </a>
                              </li>
                            </ul>
                            <h4 className="team_member_name">Orion Maxwell</h4>
                            <span className="team_member_designation mb-0">
                              Project Manager
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Team Section - End
  ================================================== */}
        {/* White Paper Section - Start
  ================================================== */}
        <section
          id="id_ico_whitepaper_section"
          className="ico_whitepaper_section section_space pb-0 section_decoration section_shadow_top"
        >
          <div className="decoration_item shape_divider_1">
            <img
              src="assets/images/shapes/shape_section_divider_1.svg"
              alt="Shape Divider"
            />
          </div>
          <div className="container">
            <div
              className="ico_heading_block text-center mt-lg-4"
              data-aos="fade-up"
              data-aos-duration={800}
            >
              <h2 className="heading_text mb-0">Whitepaper</h2>
            </div>
            <div
              className="whitepaper_content"
              data-aos="fade-up"
              data-aos-duration={800}
              data-aos-delay={100}
            >
              <div className="row m-0 align-items-center">
                <div className="col-lg-6 p-0">
                  <div
                    className="whitepaper_image_wrap"
                    style={{
                      backgroundImage:
                        'url("assets/images/about/whitepaper_image_bg.webp")'
                    }}
                  >
                    <div className="image_block">
                      <img
                        src="assets/images/about/ico_whitepager_image.webp"
                        alt="ICO White Paper Image"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 p-0">
                  <div className="whitepaper_info_wrap">
                    <div className="info_wrap_1">
                      <h3 className="heading_text">Audit Results</h3>
                      <p>
                        Ginox has been successfully audited by the trusted
                        organizations BitTorrent and Stacks. Passing these audits
                        underscores our dedication to building a safe and robust
                        solution for all users.
                      </p>
                      <ul className="partners_group unordered_list">
                        <li>
                          <div className="ico_partner_logo">
                            <a className="logo_wrap" href="#!">
                              <img
                                src="assets/images/partners/partner_logo_1.svg"
                                alt="Partner Logo"
                              />
                              <span className="dot_1" />
                              <span className="dot_2" />
                              <span className="dot_3" />
                              <span className="dot_4" />
                            </a>
                          </div>
                        </li>
                        <li>
                          <div className="ico_partner_logo">
                            <a className="logo_wrap" href="#!">
                              <img
                                src="assets/images/partners/partner_logo_2.svg"
                                alt="Partner Logo"
                              />
                              <span className="dot_1" />
                              <span className="dot_2" />
                              <span className="dot_3" />
                              <span className="dot_4" />
                            </a>
                          </div>
                        </li>
                      </ul>
                    </div>
                    <div className="info_wrap_2">
                      <h3 className="heading_text">Explore Whitepaper</h3>
                      <p>
                        Here is our full documents that help you to understand deeply
                        about us and our operation.
                      </p>
                      <div className="row">
                        <div className="col-md-6">
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <img
                                  src="assets/icons/icon_check.svg"
                                  alt="Icon Check"
                                />
                              </span>
                              <span className="iconlist_label">White Paper.</span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <img
                                  src="assets/icons/icon_check.svg"
                                  alt="Icon Check"
                                />
                              </span>
                              <span className="iconlist_label">
                                Privacy &amp; Policy.
                              </span>
                            </li>
                          </ul>
                        </div>
                        <div className="col-md-6">
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <img
                                  src="assets/icons/icon_check.svg"
                                  alt="Icon Check"
                                />
                              </span>
                              <span className="iconlist_label">
                                Terms Of Coin Sale.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <img
                                  src="assets/icons/icon_check.svg"
                                  alt="Icon Check"
                                />
                              </span>
                              <span className="iconlist_label">One Pager.</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                      <a className="ico_creative_btn" href="#!">
                        <span className="btn_wrapper">
                          <span className="btn_icon_left">
                            <small className="dot_top" />
                            <small className="dot_bottom" />
                            <svg
                              className="icon_arrow_left"
                              viewBox="0 0 28 23"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M13.4106 20.8083L5.36673 12.6878C5.26033 12.5804 5.11542 12.52 4.96423 12.52H1.84503C1.34158 12.52 1.08822 13.1276 1.44252 13.4852L9.48642 21.6057C9.59281 21.7131 9.73773 21.7736 9.88892 21.7736H13.0081C13.5116 21.7736 13.7649 21.166 13.4106 20.8083Z" />
                              <path d="M12.6803 9.57324H24.71C25.7116 9.57324 26.5234 10.3851 26.5234 11.3866C26.5234 12.3882 25.7116 13.2 24.71 13.2H12.6803C11.6788 13.2 10.8669 12.3882 10.8669 11.3866C10.8669 10.3851 11.6788 9.57324 12.6803 9.57324Z" />
                              <path d="M1.44252 9.28834L9.48641 1.16784C9.59281 1.06043 9.73772 1 9.88891 1H13.0081C13.5116 1 13.7649 1.60758 13.4106 1.96525L5.36672 10.0858C5.26033 10.1932 5.11541 10.2536 4.96422 10.2536H1.84502C1.34158 10.2536 1.08822 9.64601 1.44252 9.28834Z" />
                            </svg>
                          </span>
                          <span className="btn_label">Download White Papper</span>
                          <span className="btn_icon_right">
                            <small className="dot_top" />
                            <small className="dot_bottom" />
                            <svg
                              className="icon_arrow_right"
                              viewBox="0 0 27 23"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M13.6558 2.19168L21.6997 10.3122C21.8061 10.4196 21.951 10.48 22.1022 10.48H25.2214C25.7248 10.48 25.9782 9.87238 25.6239 9.51478L17.58 1.39428C17.4736 1.28688 17.3287 1.22638 17.1775 1.22638H14.0583C13.5548 1.22638 13.3015 1.83398 13.6558 2.19168Z" />
                              <path d="M14.3861 13.4268H2.35637C1.35486 13.4268 0.542969 12.6149 0.542969 11.6134C0.542969 10.6118 1.35486 9.79996 2.35637 9.79996H14.3861C15.3876 9.79996 16.1995 10.6118 16.1995 11.6134C16.1995 12.6149 15.3876 13.4268 14.3861 13.4268Z" />
                              <path d="M25.6239 13.7117L17.58 21.8322C17.4736 21.9396 17.3287 22 17.1775 22H14.0583C13.5548 22 13.3015 21.3924 13.6558 21.0347L21.6997 12.9142C21.8061 12.8068 21.951 12.7464 22.1022 12.7464H25.2214C25.7248 12.7464 25.9782 13.354 25.6239 13.7117Z" />
                            </svg>
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* White Paper Section - End
  ================================================== */}
        {/* Event Section - Start
  ================================================== */}
        <section className="ico_event_section section_space pb-0 section_decoration mt-lg-5">
          <div className="container">
            <div
              className="ico_heading_block text-center mt-lg-5 pt-lg-5"
              data-aos="fade-up"
              data-aos-duration={800}
            >
              <h2 className="heading_text mb-0">Our Upcoming Events</h2>
            </div>
            <div className="row">
              <div className="col-lg-6 order-lg-last">
                <ul className="event_loop_builder unordered_list_block">
                  <li data-aos="fade-up" data-aos-duration={800} data-aos-delay={100}>
                    <div className="event_card_block">
                      <a className="event_image" href="#!">
                        <img
                          src="assets/images/events/event_image_4.webp"
                          alt="Event Image"
                        />
                      </a>
                      <div className="event_date">
                        <i className="fa-solid fa-calendar-days" />
                        <span>24, Dec 2025</span>
                      </div>
                      <div className="event_info">
                        <div className="event_location">
                          <i className="fa-regular fa-location-dot" />
                          139 W, 46th Street, Dubai.
                        </div>
                        <h3 className="event_title">
                          <a href="#!">
                            Blockchain Horizons The Future of Digital Finance.
                          </a>
                        </h3>
                        <a className="ico_btn_link" href="#!">
                          <span className="btn_label">Get a Tickets</span>
                          <span className="btn_icon">
                            <svg
                              className="icon_arrow"
                              viewBox="0 0 27 23"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M13.6558 2.19168L21.6997 10.3122C21.8061 10.4196 21.951 10.48 22.1022 10.48H25.2214C25.7248 10.48 25.9782 9.87238 25.6239 9.51478L17.58 1.39428C17.4736 1.28688 17.3287 1.22638 17.1775 1.22638H14.0583C13.5548 1.22638 13.3015 1.83398 13.6558 2.19168Z" />
                              <path d="M14.3861 13.4268H2.35637C1.35486 13.4268 0.542969 12.6149 0.542969 11.6134C0.542969 10.6118 1.35486 9.79996 2.35637 9.79996H14.3861C15.3876 9.79996 16.1995 10.6118 16.1995 11.6134C16.1995 12.6149 15.3876 13.4268 14.3861 13.4268Z" />
                              <path d="M25.6239 13.7117L17.58 21.8322C17.4736 21.9396 17.3287 22 17.1775 22H14.0583C13.5548 22 13.3015 21.3924 13.6558 21.0347L21.6997 12.9142C21.8061 12.8068 21.951 12.7464 22.1022 12.7464H25.2214C25.7248 12.7464 25.9782 13.354 25.6239 13.7117Z" />
                            </svg>
                          </span>
                        </a>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="col-lg-6">
                <ul className="event_loop_builder unordered_list_block">
                  <li data-aos="fade-up" data-aos-duration={800} data-aos-delay={100}>
                    <div className="event_block_left_image">
                      <a className="event_image" href="#!">
                        <img
                          src="assets/images/events/event_image_1.webp"
                          alt="Event Image"
                        />
                        <span className="event_date">24, Nov 2025</span>
                      </a>
                      <div className="event_info">
                        <div className="event_location">
                          <i className="fa-regular fa-location-dot" />
                          139 W, 46th Street, Dubai.
                        </div>
                        <h3 className="event_title mb-0">
                          <a href="#!">
                            Digital Assets Forum Navigating the Crypto Landscape.
                          </a>
                        </h3>
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={800} data-aos-delay={200}>
                    <div className="event_block_left_image">
                      <a className="event_image" href="#!">
                        <img
                          src="assets/images/events/event_image_2.webp"
                          alt="Event Image"
                        />
                        <span className="event_date">24, Nov 2025</span>
                      </a>
                      <div className="event_info">
                        <div className="event_location">
                          <i className="fa-regular fa-location-dot" />
                          New York, NY 10036, USA.
                        </div>
                        <h3 className="event_title mb-0">
                          <a href="#!">
                            Ginox Impact Rising Stars in the Crypto Space.
                          </a>
                        </h3>
                      </div>
                    </div>
                  </li>
                  <li data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                    <div className="event_block_left_image">
                      <a className="event_image" href="#!">
                        <img
                          src="assets/images/events/event_image_3.webp"
                          alt="Event Image"
                        />
                        <span className="event_date">24, Nov 2025</span>
                      </a>
                      <div className="event_info">
                        <div className="event_location">
                          <i className="fa-regular fa-location-dot" />
                          139 W, 46th Street, Australia.
                        </div>
                        <h3 className="event_title mb-0">
                          <a href="#!">
                            Mining Matters Maximizing Returns in Crypto Mining.
                          </a>
                        </h3>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="decoration_item shape_divider_1">
            <img
              src="assets/images/shapes/shape_section_divider_2.svg"
              alt="Shape Divider"
            />
          </div>
          <div className="decoration_item shape_shadow_1">
            <img
              src="assets/images/shapes/shape_poligon.svg"
              alt="Shape Color Shadow"
            />
          </div>
          <div className="decoration_item shape_shadow_2">
            <img
              src="assets/images/shapes/shape_poligon.svg"
              alt="Shape Color Shadow"
            />
          </div>
        </section>
        {/* Event Section - End
  ================================================== */}
        {/* FAQ Section - Start
  ================================================== */}
        <section className="faq_section section_space">
          <div className="container">
            <div
              className="ico_heading_block text-center"
              data-aos="fade-up"
              data-aos-duration={800}
            >
              <h2 className="heading_text mb-0">FAQ</h2>
            </div>
            <div
              className="tab_block"
              data-aos="fade-up"
              data-aos-duration={800}
              data-aos-delay={100}
            >
              <div className="d-flex justify-content-center">
                <ul
                  className="nav unordered_list justify-content-md-center"
                  role="tablist"
                >
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link active"
                      data-bs-target="#tab_general_question"
                      data-bs-toggle="tab"
                      type="button"
                      role="tab"
                      aria-selected="true"
                    >
                      General Question
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      data-bs-target="#tab_ico_questions"
                      data-bs-toggle="tab"
                      type="button"
                      role="tab"
                      aria-selected="false"
                    >
                      ICO Questions
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      data-bs-target="#tab_tokens_sales"
                      data-bs-toggle="tab"
                      type="button"
                      role="tab"
                      aria-selected="false"
                    >
                      Tokens Sales
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      data-bs-target="#tab_clients_releted"
                      data-bs-toggle="tab"
                      type="button"
                      role="tab"
                      aria-selected="false"
                    >
                      Clients Releted
                    </button>
                  </li>
                </ul>
              </div>
              <div className="tab-content">
                <div
                  className="tab-pane fade show active"
                  role="tabpanel"
                  id="tab_general_question"
                >
                  <div className="ico_accordion" id="accordion_1">
                    <div className="accordion-item">
                      <div
                        className="icon_arrow"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_1"
                        aria-expanded="true"
                        aria-controls="collapse_1"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_1"
                        aria-expanded="true"
                        aria-controls="collapse_1"
                      >
                        01- What is Ginox ICO?
                      </div>
                      <div
                        id="collapse_1"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#accordion_1"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_2"
                        aria-expanded="false"
                        aria-controls="collapse_2"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_2"
                        aria-expanded="false"
                        aria-controls="collapse_2"
                      >
                        02- How can I participate in the Ginox ICO?
                      </div>
                      <div
                        id="collapse_2"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_1"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_3"
                        aria-expanded="false"
                        aria-controls="collapse_3"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_3"
                        aria-expanded="false"
                        aria-controls="collapse_3"
                      >
                        03- What are the benefits of investing in Ginox ICO?
                      </div>
                      <div
                        id="collapse_3"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_1"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_4"
                        aria-expanded="false"
                        aria-controls="collapse_4"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_4"
                        aria-expanded="false"
                        aria-controls="collapse_4"
                      >
                        04- What is the total supply of Ginox tokens?
                      </div>
                      <div
                        id="collapse_4"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_1"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_5"
                        aria-expanded="false"
                        aria-controls="collapse_5"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_5"
                        aria-expanded="false"
                        aria-controls="collapse_5"
                      >
                        05- Can I sell my tokens after the ICO?
                      </div>
                      <div
                        id="collapse_5"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_1"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tab-pane fade" role="tabpanel" id="tab_ico_questions">
                  <div className="ico_accordion" id="accordion_2">
                    <div className="accordion-item">
                      <div
                        className="icon_arrow"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_6"
                        aria-expanded="true"
                        aria-controls="collapse_6"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_6"
                        aria-expanded="true"
                        aria-controls="collapse_6"
                      >
                        01- What is Ginox ICO?
                      </div>
                      <div
                        id="collapse_6"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#accordion_2"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_7"
                        aria-expanded="false"
                        aria-controls="collapse_7"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_7"
                        aria-expanded="false"
                        aria-controls="collapse_7"
                      >
                        02- How can I participate in the Ginox ICO?
                      </div>
                      <div
                        id="collapse_7"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_2"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_8"
                        aria-expanded="false"
                        aria-controls="collapse_8"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_8"
                        aria-expanded="false"
                        aria-controls="collapse_8"
                      >
                        03- What are the benefits of investing in Ginox ICO?
                      </div>
                      <div
                        id="collapse_8"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_2"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_9"
                        aria-expanded="false"
                        aria-controls="collapse_9"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_9"
                        aria-expanded="false"
                        aria-controls="collapse_9"
                      >
                        04- What is the total supply of Ginox tokens?
                      </div>
                      <div
                        id="collapse_9"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_2"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_10"
                        aria-expanded="false"
                        aria-controls="collapse_10"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_10"
                        aria-expanded="false"
                        aria-controls="collapse_10"
                      >
                        05- Can I sell my tokens after the ICO?
                      </div>
                      <div
                        id="collapse_10"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_2"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tab-pane fade" role="tabpanel" id="tab_tokens_sales">
                  <div className="ico_accordion" id="accordion_3">
                    <div className="accordion-item">
                      <div
                        className="icon_arrow"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_11"
                        aria-expanded="true"
                        aria-controls="collapse_11"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_11"
                        aria-expanded="true"
                        aria-controls="collapse_11"
                      >
                        01- What is Ginox ICO?
                      </div>
                      <div
                        id="collapse_11"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#accordion_3"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_12"
                        aria-expanded="false"
                        aria-controls="collapse_12"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_12"
                        aria-expanded="false"
                        aria-controls="collapse_12"
                      >
                        02- How can I participate in the Ginox ICO?
                      </div>
                      <div
                        id="collapse_12"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_3"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_13"
                        aria-expanded="false"
                        aria-controls="collapse_13"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_13"
                        aria-expanded="false"
                        aria-controls="collapse_13"
                      >
                        03- What are the benefits of investing in Ginox ICO?
                      </div>
                      <div
                        id="collapse_13"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_3"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_14"
                        aria-expanded="false"
                        aria-controls="collapse_14"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_14"
                        aria-expanded="false"
                        aria-controls="collapse_14"
                      >
                        04- What is the total supply of Ginox tokens?
                      </div>
                      <div
                        id="collapse_14"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_3"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_15"
                        aria-expanded="false"
                        aria-controls="collapse_15"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_15"
                        aria-expanded="false"
                        aria-controls="collapse_15"
                      >
                        05- Can I sell my tokens after the ICO?
                      </div>
                      <div
                        id="collapse_15"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_3"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  role="tabpanel"
                  id="tab_clients_releted"
                >
                  <div className="ico_accordion" id="accordion_4">
                    <div className="accordion-item">
                      <div
                        className="icon_arrow"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_16"
                        aria-expanded="true"
                        aria-controls="collapse_16"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_16"
                        aria-expanded="true"
                        aria-controls="collapse_16"
                      >
                        01- What is Ginox ICO?
                      </div>
                      <div
                        id="collapse_16"
                        className="accordion-collapse collapse show"
                        data-bs-parent="#accordion_4"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_17"
                        aria-expanded="false"
                        aria-controls="collapse_17"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_17"
                        aria-expanded="false"
                        aria-controls="collapse_17"
                      >
                        02- How can I participate in the Ginox ICO?
                      </div>
                      <div
                        id="collapse_17"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_4"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_18"
                        aria-expanded="false"
                        aria-controls="collapse_18"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_18"
                        aria-expanded="false"
                        aria-controls="collapse_18"
                      >
                        03- What are the benefits of investing in Ginox ICO?
                      </div>
                      <div
                        id="collapse_18"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_4"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_19"
                        aria-expanded="false"
                        aria-controls="collapse_19"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_19"
                        aria-expanded="false"
                        aria-controls="collapse_19"
                      >
                        04- What is the total supply of Ginox tokens?
                      </div>
                      <div
                        id="collapse_19"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_4"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <div
                        className="icon_arrow collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_20"
                        aria-expanded="false"
                        aria-controls="collapse_20"
                      >
                        <svg viewBox="0 0 23 27" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 14.597L10 2.56731C10 1.56579 10.8115 0.753906 11.8125 0.753906C12.8134 0.753906 13.6249 1.56579 13.6249 2.56731L13.6249 14.597C13.6249 15.5985 12.8134 16.4104 11.8125 16.4104C10.8115 16.4104 10 15.5985 10 14.597Z" />
                          <path d="M9.71371 25.8348L1.59744 17.7909C1.49009 17.6845 1.42969 17.5396 1.42969 17.3884L1.42969 14.2693C1.42969 13.7658 2.03695 13.5125 2.39443 13.8668L10.5108 21.9106C10.6181 22.017 10.6785 22.1619 10.6785 22.3131L10.6785 25.4323C10.6785 25.9358 10.0712 26.1891 9.71371 25.8348Z" />
                          <path d="M21.2273 13.8668L13.1111 21.9106C13.0037 22.017 12.9434 22.1619 12.9434 22.3131L12.9434 25.4323C12.9434 25.9358 13.5506 26.1891 13.9081 25.8348L22.0243 17.7909C22.1317 17.6845 22.1921 17.5396 22.1921 17.3884L22.1921 14.2693C22.1921 13.7658 21.5849 13.5125 21.2273 13.8668Z" />
                        </svg>
                      </div>
                      <div
                        className="accordion-button collapsed"
                        role="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#collapse_20"
                        aria-expanded="false"
                        aria-controls="collapse_20"
                      >
                        05- Can I sell my tokens after the ICO?
                      </div>
                      <div
                        id="collapse_20"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordion_4"
                      >
                        <div className="accordion-body">
                          <p>
                            You can participate in the Ginox ICO, simply register on
                            our platform, complete the KYC (Know Your Customer)
                            process, and follow the instructions to purchase tokens
                            during the ICO period, Once registered buy tokens with
                            secure payments.
                          </p>
                          <ul className="iconlist_block unordered_list_block">
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Sign up and complete the KYC process.
                              </span>
                            </li>
                            <li>
                              <span className="iconlist_icon">
                                <i className="fa-solid fa-circle" />
                              </span>
                              <span className="iconlist_label">
                                Follow instructions to purchase tokens securely.
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* FAQ Section - End
  ================================================== */}
  </main>
  {/* Main Body - End
      ================================================== */}















      </div>
    </>
  )
}

export default App