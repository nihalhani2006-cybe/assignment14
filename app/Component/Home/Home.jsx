





import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom'

// import '../../Component/Home/About/About'
// import '../../Component/Home/Bloge/Bloge'


// import x from '../../src/assets/logo-GdqARQRt.png'
import y from '../../src/assets/photo-1500835556837-99ac94a94552.jpg'
import z from '../../src/assets/photo-1506905925346-21bda4d32df4.jpg'
import h from '../../src/assets/photo-1507003211169-0a1dd7228f2d.jpg'
import p1 from '../../src/assets/avatar-2.jpg'
import p2 from '../../src/assets/avatar-4.avif'
import p3 from '../../src/assets/avatar-5.jpg'
import Bloge from './Bloge/Bloge'
import About from './About/About'


export default function Home() {
  return (
    <>







   <div className="home-container">
     {/* <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container">
       
 <div className="d-flex">
 <img src={x} alt="...."  className='im'/>
 <div className="d-flex flex-column">
     <h3>عدسة</h3>
     <h6 className="or fs-6">عالم التصويرالفوتوجرافى</h6>
 </div>
 </div>

         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
           <span className="navbar-toggler-icon"></span>
         </button>
         <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
       <ul classname="navbar-nav   fl">
  <li classname="nav-item    ">
    <link to="/" className="nav-link active  g" aria-current="page" />
    الرئيسية
  </li>
  <li classname="nav-item">
    <link to="/bloge" className="nav-link g" />
    المدونة
  </li>
  <li classname="nav-item">
    <link to="/about" className="nav-link  g" />
    من نحن
  </li>
</ul>




         </div>
         <i className="fa-solid fa-magnifying-glass  ms-4"></i>

         <button className="btn orn p-3">ابدأ القراءة</button>
       </div>
     </nav> */}

     <div className="main-content mx-auto">
       <p className="welcome-badge  border border-1">
    <i class="fa-solid fa-circle or"></i><i class="fa-solid fa-circle  or"></i>     مرحباً بك في عدسة 
       </p>

       <h1 className="main-title">
         اكتشف <span className="highlight">فن</span> <br /> التصوير الفوتوغرافي
       </h1>

       <p className="main-desc">
         انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
       </p>

       <div className="btn-group">
         <button className="btne orn px-4 py-3 "> استكشف المقالات←</button>
         <button className="btno px-4 py-3  ">
           <i className="fas fa-info-circle"></i> اعرف المزيد
         </button>
       </div>

       <div className="stats">
         <div className="item border border-1 border-secondary px-4 py-2 rounded-3 ">
           <i className="fas fa-pen"></i>
           <div className="number">6</div>
           <div className="label">كاتب</div>
         </div>
         <div className="item  border border-1 border-secondary px-4 py-2 rounded-3">
           <i className="fas fa-folder"></i>
           <div className="number">4</div>
           <div className="label">تصنيفات</div>
         </div>
         <div className="item  border border-1 border-secondary px-4 py-2 rounded-3">
           <i className="fas fa-users"></i>
           <div className="number">+10ألف</div>
           <div className="label">قارئ</div>
         </div>
         <div className="item  border border-1 border-secondary px-4 py-2 rounded-3">
           <i className="fas fa-file-alt"></i>
           <div className="number">+50</div>
           <div className="label">مقالة</div>
         </div>
       </div>
     </div> 
   </div> 











      <div className="home-container container text-light">
        <div className=" d-flex justify-content-between  my-4">
          <div className="  btween">
            <h1 className="main-title ">مقالات مختارة</h1>
            <p className="subtitle text-secondary">محتوى منتقى لبدء رحلة تعلّمك</p>
          </div>
          <button className="btn orn  bwen">عرض الكل</button>
        </div>

        <div className="featured-article row gx-5">
          <div className="col-md-6 col-12">
            <div className="image-wrapper position-relative">
              <img
                src={y}
                alt="مقال مميز"
                className="featured-image rounded"
              />
              <span className="badge bg-warning position-absolute top-0 end-0 m-3">⭐ مميز</span>
            </div>
          </div>

          <div className="col-md-6 col-12 d-flex flex-column justify-content-between">
            <h2 className="article-title to">
              إتقان تصوير الساعة الذهبية: دليل شامل
            </h2>
            <p className="article-desc text-secondary to">
              تعلّم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.
            </p>

            <div className="author d-flex align-items-center mt-4">
              <img
                src={p1}
                alt="صورة الكاتب"
                className="author-img rounded-circle"
              />
              <div className="d-flex justify-content-between w-100">
                <div className="author-info me-3">
                  <strong>سالم أحمد</strong>
                  <br />
                  <small className="text-secondary">15 يناير 2021</small>
                </div>

                <Link to="/blog/1" className="mt-3 or  read-link  "    >
                  اقرأ المقال ←
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="featured-article row gx-5 mt-5">
          <div className="col-md-6 col-12">
            <div className="image-wrapper position-relative">
              <img
                src={h}
                alt="مقال مميز"
                className="featured-image rounded"
              />
              <span className="badge bg-warning position-absolute top-0 end-0 m-3">⭐ مميز</span>
            </div>
          </div>

          <div className="col-md-6 col-12 d-flex flex-column justify-content-between">
            <h2 className="article-title to">
              إتقان تصوير الساعة الذهبية: دليل شامل
            </h2>
            <p className="article-desc text-secondary to">
              تعلّم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.
            </p>

            <div className="author d-flex align-items-center mt-4">
              <img
                src={p2}
                alt="صورة الكاتب"
                className="author-img rounded-circle"
              />
              <div className="d-flex justify-content-between w-100">
                <div className="author-info me-3">
                  <strong>سالم أحمد</strong>
                  <br />
                  <small className="text-secondary">15 يناير 2021</small>
                </div>

                <Link to="/blog/2" className="mt-3 or  read-link">
                  اقرأ المقال ←
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="featured-article row gx-5 mt-5 mb-5">
          <div className="col-md-6 col-12">
            <div className="image-wrapper position-relative">
              <img
                src={z}
                alt="مقال مميز"
                className="featured-image rounded"
              />
              <span className="badge bg-warning position-absolute top-0 end-0 m-3">⭐ مميز</span>
            </div>
          </div>

          <div className="col-md-6 col-12 d-flex flex-column justify-content-between">
            <h2 className="article-title to">
              إتقان تصوير الساعة الذهبية: دليل شامل
            </h2>
            <p className="article-desc text-secondary to">
              تعلّم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.
            </p>

            <div className="author d-flex align-items-center mt-4">
              <img
                src={p3}
                alt="صورة الكاتب"
                className="author-img rounded-circle"
              />
              <div className="d-flex justify-content-between w-100">
                <div className="author-info me-3">
                  <strong>سالم أحمد</strong>
                  <br />
                  <small className="text-secondary">15 يناير 2021</small>
                </div>

                <Link to="/blog/3" className="mt-3 or  read-link">
                  اقرأ المقال ←
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>







    


    <div className="main-content mx-auto">
       <p className="welcome-badge  border border-1  text-light">
    <i class="fa-solid fa-circle or"></i><i class="fa-solid fa-circle  or"></i>     التصنيفات 
       </p>

       <h1 className="main-title  text-light">
         اكتشف  استكشف حسب الموضوع
       </h1>

       <p className="main-desc">
        اعثر على محتوى مصمم حسب اهتماماتك
       </p>
 <div className="stats">
         <div className="item border border-1 border-secondary px-4 py-2 rounded-3 pad">
           <i className="fas fa-pen"></i>
                      <div className="label">hqhxm</div>

           <div className="number">3مقالة</div>
         </div>
         <div className="item  border border-1 border-secondary px-4 py-2 rounded-3">
           <i className="fas fa-folder"></i>
                      <div className="label">مناظر طبيعسة</div>

           <div className="number">مقالة4</div>
         </div>
         <div className="item  border border-1 border-secondary px-4 py-2 rounded-3">
           <i className="fas fa-users"></i>
           <div className="number">+10ألف</div>
           <div className="label">قارئ</div>
         </div>
         <div className="item  border border-1 border-secondary px-4 py-2 rounded-3">
           <i className="fas fa-file-alt"></i>
           <div className="number">+50</div>
           <div className="label">مقالة</div>
         </div>
       </div>
</div>


 {/* <footer className="container py-5">
  <div className="row">
    <div className="col-md-4">
      <div className="d-flex align-items-center mb-3">
        <div className="orn text-white rounded p-2 me-2" style={{fontWeight: 'bold', fontSize: '1.3rem', width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>ع</div>
        <h5 className="mb-0  text-light">عدسة</h5>
      </div>
      <p className="text-secondary" style={{fontSize: '0.9rem', maxWidth: 350}}>
        مدونة متخصصة في فن التصوير الفوتوغرافي. <br />
        أشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم
      </p>
      <div className="mt-3">
        <a href="#" className="btn btn-link p-0 text-secondary me-3" aria-label="YouTube"><i className="fab fa-youtube fa-lg" /></a>
        <a href="#" className="btn btn-link p-0 text-secondary me-3" aria-label="LinkedIn"><i className="fab fa-linkedin fa-lg" /></a>
        <a href="#" className="btn btn-link p-0 text-secondary me-3" aria-label="GitHub"><i className="fab fa-github fa-lg" /></a>
        <a href="#" className="btn btn-link p-0 text-secondary" aria-label="X"><i className="fab fa-x-twitter fa-lg" /></a>
      </div>
    </div>
    <div className="col-md-2">
      <h6 className="text-white fw-bold mb-3 "> <span className="orn d-inline-block" style={{height: 3, width: 30, marginLeft: 10}} />استكشف</h6>
      <ul className="list-unstyled text-secondary">
        <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">الرئيسية</a></li>
        <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">المدونة</a></li>
        <li><a href="#" className="text-decoration-none text-secondary">من نحن</a></li>
      </ul>
    </div>
    <div className="col-md-2">
      <h6 className="text-white fw-bold mb-3"> <span className="orn d-inline-block" style={{height: 3, width: 30, marginLeft: 10}} />التصنيفات</h6>
      <ul className="list-unstyled text-secondary">
        <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">إضاءة</a></li>
        <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">بورتريه</a></li>
        <li className="mb-2"><a href="#" className="text-decoration-none text-secondary">مناظر طبيعية</a></li>
        <li><a href="#" className="text-decoration-none text-secondary">تقنيات</a></li>
      </ul>
    </div>
    <div className="col-md-4">
      <h6 className="text-white fw-bold mb-3"> <span className="orn d-inline-block" style={{height: 3, width: 30, marginLeft: 10}} />ابقى على اطلاع</h6>
      <p className="text-secondary" style={{fontSize: '0.9rem'}}>
        اشترك لتحصل على أحدث المقالات والتحديثات.
      </p>
      <form className="d-flex flex-column ">
        <input type="email" className="form-control rounded-pill me-2    bg-dark text-white" placeholder="أدخل بريدك الإلكتروني" />
        <button type="submit" className="btn orn rounded-pill  fw-bold  mt-3">اشترك</button>
      </form>
    </div>
  </div>
  <hr className="border-secondary" />
  <div className="text-center text-secondary" style={{fontSize: '0.8rem'}}>
    © 2026 عدسة صنع بحب <span className="text-danger"><i class="fa-solid fa-heart  "></i></span> كل الحقوق محفوظة
  </div>
</footer> */}


    </>
  )
}