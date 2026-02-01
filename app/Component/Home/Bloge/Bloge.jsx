import React from 'react'
import './Bloge.css'

import { Link } from "react-router-dom";

import z from '../../../src/assets/photo-1506905925346-21bda4d32df4.jpg'
// import h from '../../src/assets/photo-1507003211169-0a1dd7228f2d.jpg'
import p1 from '../../../src/assets/avatar-2.jpg'
import p2 from '../../../src/assets/avatar-4.avif'
import p3 from '../../../src/assets/avatar-5.jpg'

import y from '../../../src/assets/photo-1500835556837-99ac94a94552.jpg'
import a from '../../../src/assets/photo-1452587925148-ce544e77e70d.jpg'
import b from '../../../src/assets/photo-1512941937669-90a1b58e7e9c.jpg'
import c from '../../../src/assets/photo-1516035069371-29a1b244cc32.jpg'





export default function Bloge() {
  return (
    <div>
      <h1  className="text text-center d ">

 <div className="main-content mx-auto">
       <p className="welcome-badge  border border-1   text-light">
    <i class="fa-solid fa-circle or"></i><i class="fa-solid fa-circle  or"></i>     مدونتنا 
       </p>

       <h1 className="main-title   text-light ">
         اكتشف <span className="highlight">مقالاتنا</span> <br /> <span  className="fs-1">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
            </span>


       </h1>
</div>

      </h1>








<div className="container py-4">
  <ul className="nav nav-tabs justify-content-end mb-4" id="myTab" role="tablist">
    <li className="nav-item" role="presentation">
      <button className="nav-link active rounded-pill px-4 py-2 bg-orange border-0" id="all-articles-tab" data-bs-toggle="tab" data-bs-target="#all-articles" type="button" role="tab" aria-controls="all-articles" aria-selected="true">
        جميع المقالات
      </button>
    </li>
    <li className="nav-item" role="presentation">
      <button className="nav-link rounded-pill px-4 py-2 text-white" id="lighting-tab" data-bs-toggle="tab" data-bs-target="#lighting" type="button" role="tab" aria-controls="lighting" aria-selected="false">
        إضاءة
      </button>
    </li>
    <li className="nav-item" role="presentation">
      <button className="nav-link rounded-pill px-4 py-2 text-white" id="portrait-tab" data-bs-toggle="tab" data-bs-target="#portrait" type="button" role="tab" aria-controls="portrait" aria-selected="false">
        بورتريه
      </button>
    </li>
    <li className="nav-item" role="presentation">
      <button className="nav-link rounded-pill px-4 py-2 text-white" id="nature-tab" data-bs-toggle="tab" data-bs-target="#nature" type="button" role="tab" aria-controls="nature" aria-selected="false">
        مناظر طبيعية
      </button>
    </li>
    <li className="nav-item" role="presentation">
      <button className="nav-link rounded-pill px-4 py-2 text-white" id="organi" data-bs-toggle="tab" data-bs-target="#tq" type="button" role="tab" aria-controls="tq" aria-selected="false">
        تقنيات
      </button>
    </li>
    <li className="nav-item" role="presentation">
      <button className="nav-link rounded-pill px-4 py-2 text-white" id="orgn" data-bs-toggle="tab" data-bs-target="#ma" type="button" role="tab" aria-controls="ma" aria-selected="false">
معدات     
      </button>
    </li>
  </ul>
  <div className="tab-content  mt-5" id="myTabContent">
    <div className="tab-pane fade show active" id="all-articles" role="tabpanel" aria-labelledby="all-articles-tab">
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
     <Link to="/bloge/1">      <img src={z} className="card-img rounded-3" alt="مناظر طبيعية" /> </Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>مناظر طبيعية</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 10 دقائق للقراءة - 10 يناير 2022</small>
              <h5 className="card-title mt-2">دليل تصوير المناظر الطبيعية: من المبتدئ إلى المحترف</h5>
              <p className="card-text text-muted small">استكشف تقنيات تصوير المناظر الطبيعية الخلابة وكيفية التقاط جمال الطبيعة بعدستك.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
     <Link to="/bloge/3">        <img src={p1} className="card-img rounded-3" alt="بورتريه" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>بورتريه</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 6 دقائق للقراءة - 12 يناير 2022</small>
              <h5 className="card-title mt-2">أسرار تصوير البورتريه، كيف تلتقط روح الشخصية</h5>
              <p className="card-text text-muted small">اكتشف تقنيات احترافية لتصوير بورتريهات تعبر عن شخصية الموضوع الحقيقية.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
   <Link to="/bloge/2">           <img src={y} className="card-img rounded-3" alt="إضاءة" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>إضاءة</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 8 دقائق للقراءة - 15 يناير 2022</small>
              <h5 className="card-title mt-2">إتقان تصوير الساعة الذهبية: دليل شامل</h5>
              <p className="card-text text-muted small">تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والكوّن.</p>
            </div>
          </div>
        </div>



 <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
       <Link to="/bloge/2">       <img src={y} className="card-img rounded-3" alt="إضاءة" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>إضاءة</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 8 دقائق للقراءة - 15 يناير 2022</small>
              <h5 className="card-title mt-2">إتقان تصوير الساعة الذهبية: دليل شامل</h5>
              <p className="card-text text-muted small">تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والكوّن.</p>
            </div>
          </div>
        </div>




 <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
        <Link to="/bloge/2">      <img src={y} className="card-img rounded-3" alt="إضاءة" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>إضاءة</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 8 دقائق للقراءة - 15 يناير 2022</small>
              <h5 className="card-title mt-2">إتقان تصوير الساعة الذهبية: دليل شامل</h5>
              <p className="card-text text-muted small">تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والكوّن.</p>
            </div>
          </div>
        </div>



 <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
        <Link to="/bloge/1">      <img src={z} className="card-img rounded-3" alt="إضاءة" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>إضاءة</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 8 دقائق للقراءة - 15 يناير 2022</small>
              <h5 className="card-title mt-2">إتقان تصوير الساعة الذهبية: دليل شامل</h5>
              <p className="card-text text-muted small">تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والكوّن.</p>
            </div>
          </div>
        </div>









      </div>
    </div>
    <div className="tab-pane fade" id="lighting" role="tabpanel" aria-labelledby="lighting-tab">
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
        <Link to="/bloge/2">      <img src={y} className="card-img rounded-3" alt="إضاءة" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>إضاءة</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 8 دقائق للقراءة - 15 يناير 2022</small>
              <h5 className="card-title mt-2">إتقان تصوير الساعة الذهبية: دليل شامل</h5>
              <p className="card-text text-muted small">تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والكوّن.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
       <Link to="/bloge/2">      <img src={y} className="card-img rounded-3" alt="إضاءة" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>إضاءة</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 8 دقائق للقراءة - 15 يناير 2022</small>
              <h5 className="card-title mt-2">إتقان تصوير الساعة الذهبية: دليل شامل</h5>
              <p className="card-text text-muted small">تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والكوّن.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
      <Link to="/bloge/2">       <img src={y} className="card-img rounded-3" alt="إضاءة" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>إضاءة</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 8 دقائق للقراءة - 15 يناير 2022</small>
              <h5 className="card-title mt-2">إتقان تصوير الساعة الذهبية: دليل شامل</h5>
              <p className="card-text text-muted small">تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والكوّن.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="tab-pane fade" id="portrait" role="tabpanel" aria-labelledby="portrait-tab">
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
       <Link to="/bloge/3">     <img src={p1} className="card-img rounded-3" alt="بورتريه" /></Link> 
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>بورتريه</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 6 دقائق للقراءة - 12 يناير 2022</small>
              <h5 className="card-title mt-2">أسرار تصوير البورتريه، كيف تلتقط روح الشخصية</h5>
              <p className="card-text text-muted small">اكتشف تقنيات احترافية لتصوير بورتريهات تعبر عن شخصية الموضوع الحقيقية.</p>
            </div>
          </div>
        </div>

          <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
        <Link to="/bloge/4">     <img src={p2} className="card-img rounded-3" alt="بورتريه" /></Link> 
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>بورتريه</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 6 دقائق للقراءة - 12 يناير 2022</small>
              <h5 className="card-title mt-2">أسرار تصوير البورتريه، كيف تلتقط روح الشخصية</h5>
              <p className="card-text text-muted small">اكتشف تقنيات احترافية لتصوير بورتريهات تعبر عن شخصية الموضوع الحقيقية.</p>
            </div>
          </div>
        </div>

          <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
       <Link to="/bloge/5">      <img src={p3} className="card-img rounded-3" alt="بورتريه" /></Link> 
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>بورتريه</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 6 دقائق للقراءة - 12 يناير 2022</small>
              <h5 className="card-title mt-2">أسرار تصوير البورتريه، كيف تلتقط روح الشخصية</h5>
              <p className="card-text text-muted small">اكتشف تقنيات احترافية لتصوير بورتريهات تعبر عن شخصية الموضوع الحقيقية.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="tab-pane fade" id="nature" role="tabpanel" aria-labelledby="nature-tab">
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
      <Link to="/bloge/1">        <img src={z} className="card-img rounded-3" alt="مناظر طبيعية" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>مناظر طبيعية</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 10 دقائق للقراءة - 10 يناير 2022</small>
              <h5 className="card-title mt-2">دليل تصوير المناظر الطبيعية: من المبتدئ إلى المحترف</h5>
              <p className="card-text text-muted small">استكشف تقنيات تصوير المناظر الطبيعية الخلابة وكيفية التقاط جمال الطبيعة بعدستك.</p>
            </div>
          </div>
        </div>
      </div>
    </div>






    <div className="tab-pane fade" id="tq" role="tabpanel" aria-labelledby="organi">
      <div className="row g-3">

       <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
        <Link to="/bloge/6">    <img src={a} className="card-img rounded-3" alt="بورتريه" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>بورتريه</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 6 دقائق للقراءة - 12 يناير 2022</small>
              <h5 className="card-title mt-2">أسرار تصوير البورتريه، كيف تلتقط روح الشخصية</h5>
              <p className="card-text text-muted small">اكتشف تقنيات احترافية لتصوير بورتريهات تعبر عن شخصية الموضوع الحقيقية.</p>
            </div>
          </div>
        </div>




               <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
         <Link to="/bloge/7">    <img src={b} className="card-img rounded-3" alt="بورتريه" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>بورتريه</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 6 دقائق للقراءة - 12 يناير 2022</small>
              <h5 className="card-title mt-2">أسرار تصوير البورتريه، كيف تلتقط روح الشخصية</h5>
              <p className="card-text text-muted small">اكتشف تقنيات احترافية لتصوير بورتريهات تعبر عن شخصية الموضوع الحقيقية.</p>
            </div>
          </div>
        </div>


</div>









    </div>
    <div className="tab-pane fade" id="ma" role="tabpanel" aria-labelledby="orgn">








               <div className="col-md-4">
          <div className="card bg-dark text-white border-0 rounded-3">
        <Link to="/bloge/8">    <img src={c} className="card-img rounded-3" alt="بورتريه" /></Link>
            <div className="badge bg-dark position-absolute top-0 end-0 m-2 px-3 py-1 rounded-3" style={{opacity: '0.9'}}>بورتريه</div>
            <div className="card-body">
              <small className="text-secondary"><i className="fa fa-clock me-1" /> 6 دقائق للقراءة - 12 يناير 2022</small>
              <h5 className="card-title mt-2">أسرار تصوير البورتريه، كيف تلتقط روح الشخصية</h5>
              <p className="card-text text-muted small">اكتشف تقنيات احترافية لتصوير بورتريهات تعبر عن شخصية الموضوع الحقيقية.</p>
            </div>
          </div>
        </div>









    </div>





  </div>
</div>

  





    </div>
  )
}
