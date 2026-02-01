import { Link } from "react-router-dom";

export default function footer() {
  return (
    <>
    
    
    
    
    
    <footer className="container py-5">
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
</footer>
    
    
    
    
    </>
  );
}
