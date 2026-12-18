import HeadingAccent from './HeadingAccent';
import { productOverviews } from '@/data/productOverviews';
import Image from 'next/image';
import Link from 'next/link';
import { ProductArtMotion } from './ArloDecorativeMotion';
import styles from './ArloProducts.module.css';

const exhibit = [
  { id: 'sandesh-ai', href: '/products/sandesh-ai', caption: 'Business conversations' },
  { id: 'sampark-ai', href: '/products/sampark-ai', caption: 'WhatsApp business workflows' },
  { id: 'arlo-auth', href: '/products/arlo-auth', caption: 'Web identity' },
  { id: 'samvad-messenger', href: '/products/samvad-messenger', caption: 'Personal messaging' },
  { id: 'samraksha', href: '/products/samraksha', caption: 'Document organization' },
  { id: 'sanraksha', href: '/sanraksha', caption: 'Android vault project' },
] as const;

const number = (index: number) => String(index + 1).padStart(2, '0');

export default function ArloProducts() {
  return (
    <section id="products" className={styles.section} aria-labelledby="arlo-products-title">
      <div className={styles.frame}>
        <div className={styles.index}>
          <span className={styles.kicker}>Arlo products</span>
          <h2 id="arlo-products-title" data-arlo-display-heading>The Arlo <HeadingAccent>ecosystem</HeadingAccent></h2>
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
          {exhibit.map(({ id, href, caption }, index) => {
            const product = productOverviews[id];
            return (
              <article key={id} className={index < 2 ? styles.featured : styles.card} id={`arloproduct-${id}`}>
                <div className={styles.copy}>
                  <span className={styles.availability}>{product.availability}</span>
                  <h3>{product.name}</h3>
                  <p>{product.summary}</p>
                  <Link href={href} className={styles.textLink}>
                    Explore {product.name} <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <figure>
                  <div className={styles.image}>
                    <ProductArtMotion>
                      <Image
                        src={`/images/arlo-editorial/v2/product/${id}.webp`}
                        fill
                        sizes={index < 2 ? '(max-width: 820px) 100vw, 55vw' : '(max-width: 580px) 100vw, (max-width: 1000px) 50vw, 25vw'}
                        alt=""
                      />
                    </ProductArtMotion>
                  </div>
                  <figcaption className={styles.caption}>
                    <span>{number(index)} / {caption}</span>
                    <span>Editorial artwork</span>
                  </figcaption>
                </figure>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
