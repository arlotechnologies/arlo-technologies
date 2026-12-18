import { productOverviews } from '@/data/productOverviews';
import Image from 'next/image';
import Link from 'next/link';
import { ProductArtMotion } from './ArloDecorativeMotion';
import styles from './ArloProducts.module.css';

const exhibit = [
  { id: 'sandesh-ai', href: '/products/sandesh-ai', caption: 'Business conversations', color: '#dcdff0' },
  { id: 'sampark-ai', href: '/products/sampark-ai', caption: 'WhatsApp business workflows', color: '#d5e3d7' },
  { id: 'arlo-auth', href: '/products/arlo-auth', caption: 'Web identity', color: '#dbe1ef' },
  { id: 'samvad-messenger', href: '/products/samvad-messenger', caption: 'Personal messaging', color: '#d8e7e9' },
  { id: 'samraksha', href: '/products/samraksha', caption: 'Document organization', color: '#d5e3da' },
  { id: 'sanraksha', href: '/sanraksha', caption: 'Android vault project', color: '#dedee6' },
] as const;

const number = (index: number) => String(index + 1).padStart(2, '0');

export default function ArloProducts() {
  return (
    <section id="products" className={styles.section} aria-labelledby="arlo-products-title">
      <div className={styles.frame}>
        <div className={styles.index}>
          <span className={styles.kicker}>Arlo products</span>
          <h2 id="arlo-products-title">The Arlo ecosystem</h2>
          <p>Sandesh AI and Sampark AI are where we’re starting with business workflows. Arlo’s other products focus on identity, personal messaging, and document organization. See each product page for availability.</p>
          <nav aria-label="Jump to a product" className={styles.navigation}>
            <ol>
              {exhibit.map(({ id }, index) => (
                <li key={id}>
                  <a href={`#arloproduct-${id}`}>
                    <span>{number(index)}</span>
                    {productOverviews[id].name}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <Link href="/products" className={styles.textLink}>Explore the ecosystem <span aria-hidden="true">↗</span></Link>
        </div>
        <div className={styles.cards}>
          {exhibit.map(({ id, href, caption, color }, index) => {
            const product = productOverviews[id];
            return (
              <article key={id} className={styles.card} id={`arloproduct-${id}`}>
                <figure>
                  <div className={styles.image} style={{ backgroundColor: color }}>
                    <ProductArtMotion>
                      <Image
                        src={`/images/arlo-editorial/v2/product/${id}.webp`}
                        fill
                        sizes="(max-width: 899px) calc(100vw - 40px), (max-width: 1400px) 58vw, 800px"
                        alt=""
                      />
                    </ProductArtMotion>
                  </div>
                  <figcaption className={styles.caption}>
                    <span>{number(index)} / {caption}</span>
                    <span>Editorial artwork</span>
                  </figcaption>
                </figure>
                <div className={styles.copy}>
                  <span className={styles.availability}>{product.availability}</span>
                  <h3>{product.name}</h3>
                  <p>{product.summary}</p>
                  <Link href={href} className={styles.textLink}>
                    Explore {product.name} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
