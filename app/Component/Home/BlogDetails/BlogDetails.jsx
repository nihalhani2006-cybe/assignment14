





import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const allPosts = [
  { id: 1, title: "إتقان تصوير الساعة الذهبية", category: "تصوير", content: [
<>









<div className="container-fluid py-4  ">
  <div className="row">
   
    <div className="col-md-9 px-4">
      <p className="mb-3" style={{fontSize: 18, fontWeight: 600}}>
        تعلّم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.
      </p>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        الساعة الذهبية هي أكثر الأوقات سحرًا للتصوير الفوتوغرافي، ذلك الوقت القصير بعد شروق الشمس وقبل غروبها حيث يكون الضوء ناعمًا ودافئًا وساحرًا.
      </p>
      <h3 className="mt-5 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
  <i className="fas fa-camera" style={{color: '#f7941d'}} />      لماذا الساعة الذهبية؟ 
      </h3>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        الضوء خلال هذا الوقت له صفات فريدة: ظلال طويلة ناعمة، ألوان دافئة ذهبية، وتباين منخفض يجعل كل شيء يبدو أجمل. البورتريهات تكتسب توهجًا طبيعيًا، والمناظر الطبيعية تتحول إلى لوحات فنية.
      </p>
      <h3 className="mt-4 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
   <i className="fas fa-camera" style={{color: '#f7941d'}} />     التحضير المسبق 
      </h3>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        خطط لجلسة التصوير مسبقًا. استخدم تطبيقات مثل PhotoPills لمعرفة وقت الساعة الذهبية بدقة في موقعك، وصل قبل 30 دقيقة لاختيار أفضل زاوية.
      </p>
      <h3 className="mt-4 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
     <i className="fas fa-camera" style={{color: '#f7941d'}} />   إعدادات الكاميرا 
      </h3>
    </div>

 <div className="col-md-3 mb-4" style={{borderRight: '1px solid #333'}}>
      <h5 className="d-flex align-items-center mb-4" style={{fontWeight: 700, cursor: 'pointer'}}>
        محتويات المقال
        <i className="fas fa-list ms-2" style={{color: '#f7941d', background: '#2d2d2d', borderRadius: 5, padding: 5}} />
      </h5>
      <ul className="list-unstyled" style={{lineHeight: 2, fontSize: 14, color: '#aaa'}}>
        <li className="d-flex justify-content-between align-items-center"><span>1</span>
          <a href="#" className="text-light text-decoration-none">لماذا الساعة الذهبية؟</a>
          
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>2</span>

          <a href="#" className="text-light text-decoration-none">التحضير المسبق</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>3</span>

          <a href="#" className="text-light text-decoration-none">إعدادات الكاميرا</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>4</span>

          <a href="#" className="text-light text-decoration-none">التكوين الفني</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>5</span>

          <a href="#" className="text-light text-decoration-none">الخلاصة</a>
        </li>
      </ul>
      <div className="mt-5" style={{color: '#f7941d', fontSize: 14}}>
        <div className="d-flex align-items-center mb-3">
          <i className="fas fa-calendar-alt me-2" />
          <div>
            <div>١٥ يناير</div>
            <small style={{color: '#888'}}>تاريخ النشر</small>
          </div>
        </div>
        <div className="d-flex align-items-center">
          <i className="fas fa-clock me-2" />
          <div>
            <div>8 دقائق للقراءة</div>
            <small style={{color: '#888'}}>وقت القراءة</small>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>



















</>
  ], author: "سالم أحمد", date: "15 يناير 2021", image: "/src/assets/photo-1500835556837-99ac94a94552.jpg" },
  { id: 2, title: "أسرار التصوير الليلي", category: "تصوير", content: [
    <>
    
    
    
    
    
    
<div className="container-fluid py-4  ">
  <div className="row">
   
    <div className="col-md-9 px-4">
      <p className="mb-3" style={{fontSize: 18, fontWeight: 600}}>
        تعلّم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.
      </p>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        الساعة الذهبية هي أكثر الأوقات سحرًا للتصوير الفوتوغرافي، ذلك الوقت القصير بعد شروق الشمس وقبل غروبها حيث يكون الضوء ناعمًا ودافئًا وساحرًا.
      </p>
      <h3 className="mt-5 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
  <i className="fas fa-camera" style={{color: '#f7941d'}} />      لماذا الساعة الذهبية؟ 
      </h3>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        الضوء خلال هذا الوقت له صفات فريدة: ظلال طويلة ناعمة، ألوان دافئة ذهبية، وتباين منخفض يجعل كل شيء يبدو أجمل. البورتريهات تكتسب توهجًا طبيعيًا، والمناظر الطبيعية تتحول إلى لوحات فنية.
      </p>
      <h3 className="mt-4 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
   <i className="fas fa-camera" style={{color: '#f7941d'}} />     التحضير المسبق 
      </h3>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        خطط لجلسة التصوير مسبقًا. استخدم تطبيقات مثل PhotoPills لمعرفة وقت الساعة الذهبية بدقة في موقعك، وصل قبل 30 دقيقة لاختيار أفضل زاوية.
      </p>
      <h3 className="mt-4 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
     <i className="fas fa-camera" style={{color: '#f7941d'}} />   إعدادات الكاميرا 
      </h3>
    </div>

 <div className="col-md-3 mb-4" style={{borderRight: '1px solid #333'}}>
      <h5 className="d-flex align-items-center mb-4" style={{fontWeight: 700, cursor: 'pointer'}}>
        محتويات المقال
        <i className="fas fa-list ms-2" style={{color: '#f7941d', background: '#2d2d2d', borderRadius: 5, padding: 5}} />
      </h5>
      <ul className="list-unstyled" style={{lineHeight: 2, fontSize: 14, color: '#aaa'}}>
        <li className="d-flex justify-content-between align-items-center"><span>1</span>
          <a href="#" className="text-light text-decoration-none">لماذا الساعة الذهبية؟</a>
          
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>2</span>

          <a href="#" className="text-light text-decoration-none">التحضير المسبق</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>3</span>

          <a href="#" className="text-light text-decoration-none">إعدادات الكاميرا</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>4</span>

          <a href="#" className="text-light text-decoration-none">التكوين الفني</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>5</span>

          <a href="#" className="text-light text-decoration-none">الخلاصة</a>
        </li>
      </ul>
      <div className="mt-5" style={{color: '#f7941d', fontSize: 14}}>
        <div className="d-flex align-items-center mb-3">
          <i className="fas fa-calendar-alt me-2" />
          <div>
            <div>١٥ يناير</div>
            <small style={{color: '#888'}}>تاريخ النشر</small>
          </div>
        </div>
        <div className="d-flex align-items-center">
          <i className="fas fa-clock me-2" />
          <div>
            <div>8 دقائق للقراءة</div>
            <small style={{color: '#888'}}>وقت القراءة</small>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
    
    
    
    
    
    </>
  ], author: "أحمد سالم", date: "20 فبراير 2021", image: "/src/assets/photo-1507003211169-0a1dd7228f2d.jpg" },
  { id: 3, title: "تصوير الطبيعة", category: "طبيعة", content: [
    <>
    
    
    
    
    
<div className="container-fluid py-4  ">
  <div className="row">
   
    <div className="col-md-9 px-4">
      <p className="mb-3" style={{fontSize: 18, fontWeight: 600}}>
        تعلّم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.
      </p>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        الساعة الذهبية هي أكثر الأوقات سحرًا للتصوير الفوتوغرافي، ذلك الوقت القصير بعد شروق الشمس وقبل غروبها حيث يكون الضوء ناعمًا ودافئًا وساحرًا.
      </p>
      <h3 className="mt-5 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
  <i className="fas fa-camera" style={{color: '#f7941d'}} />      لماذا الساعة الذهبية؟ 
      </h3>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        الضوء خلال هذا الوقت له صفات فريدة: ظلال طويلة ناعمة، ألوان دافئة ذهبية، وتباين منخفض يجعل كل شيء يبدو أجمل. البورتريهات تكتسب توهجًا طبيعيًا، والمناظر الطبيعية تتحول إلى لوحات فنية.
      </p>
      <h3 className="mt-4 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
   <i className="fas fa-camera" style={{color: '#f7941d'}} />     التحضير المسبق 
      </h3>
      <p style={{lineHeight: '1.8', fontSize: 15}}>
        خطط لجلسة التصوير مسبقًا. استخدم تطبيقات مثل PhotoPills لمعرفة وقت الساعة الذهبية بدقة في موقعك، وصل قبل 30 دقيقة لاختيار أفضل زاوية.
      </p>
      <h3 className="mt-4 mb-3" style={{fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center', gap: 10}}>
     <i className="fas fa-camera" style={{color: '#f7941d'}} />   إعدادات الكاميرا 
      </h3>
    </div>

 <div className="col-md-3 mb-4" style={{borderRight: '1px solid #333'}}>
      <h5 className="d-flex align-items-center mb-4" style={{fontWeight: 700, cursor: 'pointer'}}>
        محتويات المقال
        <i className="fas fa-list ms-2" style={{color: '#f7941d', background: '#2d2d2d', borderRadius: 5, padding: 5}} />
      </h5>
      <ul className="list-unstyled" style={{lineHeight: 2, fontSize: 14, color: '#aaa'}}>
        <li className="d-flex justify-content-between align-items-center"><span>1</span>
          <a href="#" className="text-light text-decoration-none">لماذا الساعة الذهبية؟</a>
          
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>2</span>

          <a href="#" className="text-light text-decoration-none">التحضير المسبق</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>3</span>

          <a href="#" className="text-light text-decoration-none">إعدادات الكاميرا</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>4</span>

          <a href="#" className="text-light text-decoration-none">التكوين الفني</a>
        </li>
        <li className="d-flex justify-content-between align-items-center">          <span>5</span>

          <a href="#" className="text-light text-decoration-none">الخلاصة</a>
        </li>
      </ul>
      <div className="mt-5" style={{color: '#f7941d', fontSize: 14}}>
        <div className="d-flex align-items-center mb-3">
          <i className="fas fa-calendar-alt me-2" />
          <div>
            <div>١٥ يناير</div>
            <small style={{color: '#888'}}>تاريخ النشر</small>
          </div>
        </div>
        <div className="d-flex align-items-center">
          <i className="fas fa-clock me-2" />
          <div>
            <div>8 دقائق للقراءة</div>
            <small style={{color: '#888'}}>وقت القراءة</small>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
    
    
    
    
    </>
  ], author: "لينا محمد", date: "5 مارس 2021", image: "/src/assets/photo-1506905925346-21bda4d32df4.jpg" },
];

export default function BlogDetails() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const foundPost = allPosts.find(p => p.id === parseInt(id));
    setPost(foundPost || null);
  }, [id]);

  if (!post) {
    return (
      <div className="container text-light my-5" style={{ backgroundColor: '#121212', minHeight: '100vh', padding: '50px' }}>
        <h1>المقال غير موجود</h1>
        <Link to="/blog" className="btn btn-warning mt-3 text-light">العودة للمدونة</Link>
      </div>
    );
  }

  return (
    <div className="container text-light my-5" style={{ backgroundColor: '#121212', minHeight: '100vh', padding: '50px' }}>
      {post.image && (
        <img src={post.image} alt={post.title} className="img-fluid rounded mb-4" style={{ maxWidth: '100%', height: 'auto' }} />
      )}
      <h1 className="mb-3" style={{ color: '#ff6700' }}>{post.title}</h1>
      <div className="mb-4">
        <p className="text-secondary">
          <strong>بواسطة:</strong> {post.author} | 
          <strong> التاريخ:</strong> {post.date}
        </p>
      </div>
      <div className="content mb-5" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
        <p>{post.content}</p>
      </div>
      <Link to="/#" className="btn btn-warning mt-3 text-light" style={{ backgroundColor: '#ff6700', border: 'none' } }   id='#'>
        الصفحة الرئيسية
      </Link>
    </div>
  );
}














