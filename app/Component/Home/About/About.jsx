import React from 'react'
import './About.css'
import p1 from '../../../src/assets/avatar-2.jpg'
import p2 from '../../../src/assets/avatar-4.avif'
import p3 from '../../../src/assets/avatar-5.jpg'
export default function About() {
  return (
    <div>

  <h1  className="text text-center d ">

 <div className="main-content mx-auto">
       <p className="welcome-badge  border border-1   text-light">
    <i class="fa-solid fa-circle or"></i><i class="fa-solid fa-circle  or"></i>     من نحن 
       </p>

       <h1 className="main-title   text-light ">
         مهمتنا هي  <span className="highlight">الإعلام والإلهام
</span> <br /> 

       </h1>
       <p className="text-secondary  smal"> مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.<br/> نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.


    </p>
</div>

      </h1>






   <div className="main-content mx-auto mb-5">
    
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




<div className="container text-center text-light py-5  mt-5  mb-5" >
  <h2 className="mb-2" style={{color: '#ff8800'}}>| قيمنا |</h2>
  <p className="mb-4">المبادئ التي توجه كل ما نقوم بإنشائه</p>
 
</div>

 <div className="main-content mx-auto mb-5 ">
    
 <div className="stats">
         <div className="item border border-1 border-secondary px-4  rounded-3 pad   me-3 ms-3  " id='wcard'>
           <i className="fas fa-pen"></i>
                      <div className="number">الجودة أولاً</div>

           <div className="label smal">محتوى مدروسة</div>
         </div>
         <div className="item  border border-1 border-secondary px-4  rounded-3 me-3 ms-3  " id='wcard'>
           <i className="fas fa-folder"></i>
                      <div className="number">تركيز عملي</div>

           <div className="label smal">أمثلة واقعيةم</div>
         </div>
         <div className="item  border border-1 border-secondary px-4 rounded-3 me-3 ms-3 " id='wcard'>
           <i className="fas fa-users"></i>
           <div className="number">المجتمع</div>
           <div className="label smal">تعلم مع آلاف المصورين</div>
         </div>
         <div className="item  border border-1 border-secondary px-4  rounded-3 me-3 ms-3 " id='wcard'>
           <i className="fas fa-file-alt"></i>
           <div className="number">دائماً محدث</div>
           <div className="label smal">أحدث الاتجاهات</div>
         </div>
       </div>
</div>



  <h1  className="text text-center d ">

 <div className="main-content mx-auto">
       <p className="welcome-badge  border border-1   text-light">
    <i class="fa-solid fa-circle or"></i><i class="fa-solid fa-circle  or"></i>     من نحن 
       </p>

       <h1 className="main-title   text-light ">
         تعرف على كتابنا
       

       </h1>
       <p className="text-secondary  smal"> فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.

 


    </p>
</div>

      </h1>






<div className="container py-5">
  <div className="row justify-content-center g-4">
 
 <div className="col-md-4 col-lg-3">
      <div className="team-card border border-1 border-danger text-white rounded p-3 text-center position-relative">
        <div className="position-relative d-inline-block mb-3">
          <img src={p3} alt="........ " className="rounded-circle team-img" />
          <span className="check-icon bg-warning rounded-circle d-flex align-items-center justify-content-center">
            <i className="fas fa-check text-white" />
          </span>
        </div>
        <h5 className="fw-bold mb-1"> سالم أحمد</h5>
        <p className="text-warning mb-3 small">  مصور محترف</p>
        <div className="social-icons d-flex justify-content-center gap-2">
          <a href="#" className="btn btn-dark btn-sm social-btn" title="LinkedIn"><i className="fab fa-linkedin-in" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="GitHub"><i className="fab fa-github" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="X"><i className="fab fa-x-twitter" /></a>
        </div>
      </div>
    </div>


 <div className="col-md-4 col-lg-3">
      <div className="team-card border border-1 border-danger text-white rounded p-3 text-center position-relative">
        <div className="position-relative d-inline-block mb-3">
          <img src={p1} alt="........ " className="rounded-circle team-img" />
          <span className="check-icon bg-warning rounded-circle d-flex align-items-center justify-content-center">
            <i className="fas fa-check text-white" />
          </span>
        </div>
        <h5 className="fw-bold mb-1"> سالم أحمد</h5>
        <p className="text-warning mb-3 small">  مصور محترف</p>
        <div className="social-icons d-flex justify-content-center gap-2">
          <a href="#" className="btn btn-dark btn-sm social-btn" title="LinkedIn"><i className="fab fa-linkedin-in" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="GitHub"><i className="fab fa-github" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="X"><i className="fab fa-x-twitter" /></a>
        </div>
      </div>
    </div>


 <div className="col-md-4 col-lg-3">
      <div className="team-card border border-1 border-danger text-white rounded p-3 text-center position-relative">
        <div className="position-relative d-inline-block mb-3">
          <img src={p2} alt="........ " className="rounded-circle team-img" />
          <span className="check-icon bg-warning rounded-circle d-flex align-items-center justify-content-center">
            <i className="fas fa-check text-white" />
          </span>
        </div>
        <h5 className="fw-bold mb-1"> سالم أحمد</h5>
        <p className="text-warning mb-3 small">  مصور محترف</p>
        <div className="social-icons d-flex justify-content-center gap-2">
          <a href="#" className="btn btn-dark btn-sm social-btn" title="LinkedIn"><i className="fab fa-linkedin-in" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="GitHub"><i className="fab fa-github" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="X"><i className="fab fa-x-twitter" /></a>
        </div>
      </div>
    </div>



 <div className="col-md-4 col-lg-3">
      <div className="team-card border border-1 border-danger text-white rounded p-3 text-center position-relative">
        <div className="position-relative d-inline-block mb-3">
          <img src={p3} alt="........ " className="rounded-circle team-img" />
          <span className="check-icon bg-warning rounded-circle d-flex align-items-center justify-content-center">
            <i className="fas fa-check text-white" />
          </span>
        </div>
        <h5 className="fw-bold mb-1"> سالم أحمد</h5>
        <p className="text-warning mb-3 small">  مصور محترف</p>
        <div className="social-icons d-flex justify-content-center gap-2">
          <a href="#" className="btn btn-dark btn-sm social-btn" title="LinkedIn"><i className="fab fa-linkedin-in" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="GitHub"><i className="fab fa-github" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="X"><i className="fab fa-x-twitter" /></a>
        </div>
      </div>
    </div>

  </div>
</div>



<div className="row">
 <div className="col-md-4 col-lg-3">
      <div className="team-card border border-1 border-danger text-white rounded p-3 text-center position-relative">
        <div className="position-relative d-inline-block mb-3">
          <img src={p3} alt="........ " className="rounded-circle team-img" />
          <span className="check-icon bg-warning rounded-circle d-flex align-items-center justify-content-center">
            <i className="fas fa-check text-white" />
          </span>
        </div>
        <h5 className="fw-bold mb-1"> سالم أحمد</h5>
        <p className="text-warning mb-3 small">  مصور محترف</p>
        <div className="social-icons d-flex justify-content-center gap-2">
          <a href="#" className="btn btn-dark btn-sm social-btn" title="LinkedIn"><i className="fab fa-linkedin-in" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="GitHub"><i className="fab fa-github" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="X"><i className="fab fa-x-twitter" /></a>
        </div>
      </div>
    </div>



    
 <div className="col-md-4 col-lg-3">
      <div className="team-card border border-1 border-danger text-white rounded p-3 text-center position-relative">
        <div className="position-relative d-inline-block mb-3">
          <img src={p1} alt="........ " className="rounded-circle team-img" />
          <span className="check-icon bg-warning rounded-circle d-flex align-items-center justify-content-center">
            <i className="fas fa-check text-white" />
          </span>
        </div>
        <h5 className="fw-bold mb-1"> سالم أحمد</h5>
        <p className="text-warning mb-3 small">  مصور محترف</p>
        <div className="social-icons d-flex justify-content-center gap-2">
          <a href="#" className="btn btn-dark btn-sm social-btn" title="LinkedIn"><i className="fab fa-linkedin-in" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="GitHub"><i className="fab fa-github" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="X"><i className="fab fa-x-twitter" /></a>
        </div>
      </div>
    </div>




    
 <div className="col-md-4 col-lg-3">
      <div className="team-card border border-1 border-danger text-white rounded p-3 text-center position-relative">
        <div className="position-relative d-inline-block mb-3">
          <img src={p2} alt="........ " className="rounded-circle team-img" />
          <span className="check-icon bg-warning rounded-circle d-flex align-items-center justify-content-center">
            <i className="fas fa-check text-white" />
          </span>
        </div>
        <h5 className="fw-bold mb-1"> سالم أحمد</h5>
        <p className="text-warning mb-3 small">  مصور محترف</p>
        <div className="social-icons d-flex justify-content-center gap-2">
          <a href="#" className="btn btn-dark btn-sm social-btn" title="LinkedIn"><i className="fab fa-linkedin-in" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="GitHub"><i className="fab fa-github" /></a>
          <a href="#" className="btn btn-dark btn-sm social-btn" title="X"><i className="fab fa-x-twitter" /></a>
        </div>
      </div>
    </div>
</div>


    </div>
  )
}
