import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const allPosts = [
    { id: 1, title: "إتقان تصوير الساعة الذهبية", category: "تصوير", content: "محتوى مختصر...", author: "سالم أحمد", date: "15 يناير 2021", image: "path/to/image1.jpg" },
    { id: 2, title: "أسرار التصوير الليلي", category: "تصوير", content: "محتوى مختصر...", author: "أحمد سالم", date: "20 فبراير 2021", image: "path/to/image2.jpg" },
    { id: 3, title: "تصوير الطبيعة", category: "طبيعة", content: "محتوى مختصر...", author: "لينا محمد", date: "5 مارس 2021", image: "path/to/image3.jpg" },
    { id: 4, title: "أساسيات التصوير الرقمي", category: "تصوير", content: "محتوى مختصر...", author: "فاطمة علي", date: "10 أبريل 2021", image: "path/to/image4.jpg" },
    { id: 5, title: "تصوير الحيوانات البرية", category: "حيوانات", content: "محتوى مختصر...", author: "محمد حسن", date: "15 مايو 2021", image: "path/to/image5.jpg" },
    { id: 6, title: "تقنيات التصوير المتقدمة", category: "تصوير", content: "محتوى مختصر...", author: "سارة خالد", date: "20 يونيو 2021", image: "path/to/image6.jpg" },
    { id: 7, title: "تصوير المدن", category: "مدن", content: "محتوى مختصر...", author: "علي أحمد", date: "25 يوليو 2021", image: "path/to/image7.jpg" },
    { id: 8, title: "أسرار التصوير الرياضي", category: "رياضة", content: "محتوى مختصر...", author: "نورا سالم", date: "30 أغسطس 2021", image: "path/to/image8.jpg" },
  ];

  const [posts, setPosts] = useState(allPosts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid'); 
  const postsPerPage = 6;

  const categories = [...new Set(allPosts.map(post => post.category))];

  useEffect(() => {
    let filteredPosts = allPosts;

    if (searchTerm) {
      filteredPosts = filteredPosts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filteredPosts = filteredPosts.filter(post => post.category === selectedCategory);
    }

    setPosts(filteredPosts);
    setCurrentPage(1); 
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.ceil(posts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = posts.slice(startIndex, startIndex + postsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="container text-light my-5" style={{ backgroundColor: '#121212', minHeight: '100vh', padding: '50px' }}>
      <h1 className="mb-4" style={{ color: '#ff6700' }}>المدونة</h1>

      <div className="row mb-4">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="ابحث عن تدوينة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">جميع الفئات</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4 d-flex justify-content-end">
          <button
            className="btn btn-warning me-2"
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
          >
            {viewMode === 'grid' ? 'عرض قائمة' : 'عرض شبكة'}
          </button>
        </div>
      </div>

      <div className={row `${viewMode === 'grid' ? 'g-4' : ''}`}>
        {currentPosts.map((post) => (
          <div key={post.id} className={viewMode === 'grid' ? 'col-md-4 col-sm-6' : 'col-12 mb-3'}>
            <div className="card bg-dark text-light h-100">
              {post.image && (
                <img src={post.image} className="card-img-top" alt={post.title} style={{ height: '200px', objectFit: 'cover' }} />
              )}
              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text">{post.content.substring(0, 100)}...</p>
                <p className="text-secondary small">بواسطة: {post.author} | {post.date}</p>
                <Link to={/blog/`${post.id}`} className="btn btn-warning">اقرأ المزيد</Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <li key={page} className={page-item `${page === currentPage ? 'active' : ''}`}>
                <button className="page-link" onClick={() => handlePageChange(page)}>
                  {page}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {currentPosts.length === 0 && (
        <p className="text-center mt-4   text-danger">لا توجد تدوينات مطابقة للبحث أو التصفية.</p>
      )}
    </div>
  );
}