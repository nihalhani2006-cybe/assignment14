import { useParams, Link } from "react-router-dom";
import z from "../../src/assets/photo-1506905925346-21bda4d32df4.jpg";
import y from "../../src/assets/photo-1500835556837-99ac94a94552.jpg";
import p1 from "../../src/assets/avatar-2.jpg";
import p2 from '../../src/assets/avatar-4.avif'
import p3 from '../../src/assets/avatar-5.jpg'

import a from '../../src/assets/photo-1452587925148-ce544e77e70d.jpg'
import b from '../../src/assets/photo-1512941937669-90a1b58e7e9c.jpg'
import c from '../../src/assets/photo-1516035069371-29a1b244cc32.jpg'

const posts = [
  {
    id: 1,
    title: "دليل تصوير المناظر الطبيعية",
    image: z,
    description: "شرح كامل لتقنيات تصوير الطبيعة من الإضاءة حتى التكوين."
  },
  {
    id: 2,
    title: "إتقان تصوير الساعة الذهبية",
    image: y,
    description: "كل ما تحتاجه لالتقاط صور مذهلة وقت الغروب."
  },
  {
    id: 3,
    title: "أسرار تصوير البورتريه",
    image: p1,
    description: "كيف تبرز شخصية الإنسان بعدستك."
  },
{
    id: 4,
    title: "أسرار تصوير البورتريه",
    image: p2,
    description: "كيف تبرز شخصية الإنسان بعدستك."
  },
  {
    id: 5,
    title: "أسرار تصوير البورتريه",
    image: p3,
    description: "كيف تبرز شخصية الإنسان بعدستك."
  },

{
    id: 6,
    title: "أسرار تصوير البورتريه",
    image: a,
    description: "كيف تبرز شخصية الإنسان بعدستك."
  },
  {
    id: 7,
    title: "أسرار تصوير البورتريه",
    image: b,
    description: "كيف تبرز شخصية الإنسان بعدستك."
  },
 {
    id: 8,
    title: "أسرار تصوير البورتريه",
    image: c,
    description: "كيف تبرز شخصية الإنسان بعدستك."
  },
];

export default function BlogeDetails() {
  const { id } = useParams();
  const post = posts.find(p => p.id === Number(id));

  if (!post) {
    return <h2 className="text-center text-light">المقال غير موجود</h2>;
  }

  return (
    <div className="container text-light my-5">
      <img src={post.image} className="img-fluid rounded mb-4" />
      <h1 className="mb-3">{post.title}</h1>
      <p className="text-secondary">{post.description}</p>

      <Link to="/bloge" className="btn btn-warning mt-4">
        الرجوع للمدونة
      </Link>
    </div>
  );
}
