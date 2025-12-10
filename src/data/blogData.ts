export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  date: string;
  category: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Sala Global shines spotlight on Sri Lankan handicrafts",
    excerpt: "Sala Global presented several exquisite Sri Lankan handicrafts at the international trade show, showcasing the rich cultural heritage and artisanal excellence of our nation.",
    content: `
      <p>Sala Global has once again demonstrated the exceptional quality and cultural richness of Sri Lankan handicrafts at a prestigious international trade show. The exhibition featured a carefully curated selection of traditional and contemporary handicrafts that represent the finest craftsmanship our country has to offer.</p>
      
      <h2>A Showcase of Excellence</h2>
      <p>The event brought together artisans, collectors, and enthusiasts from around the world, providing a unique platform for Sri Lankan craftspeople to display their talents on the global stage. From intricate wood carvings to handwoven textiles, each piece told a story of tradition, skill, and artistic innovation.</p>
      
      <h2>Cultural Heritage Meets Modern Design</h2>
      <p>What makes these handicrafts truly special is the seamless blend of traditional techniques passed down through generations with contemporary design sensibilities. This fusion creates products that appeal to modern consumers while preserving the authentic character of Sri Lankan craftsmanship.</p>
      
      <h2>Economic Impact</h2>
      <p>Events like these are crucial for the economic development of local artisan communities. By connecting Sri Lankan craftspeople with international markets, Sala Global helps create sustainable livelihoods and ensures the continuation of traditional crafts for future generations.</p>
      
      <p>The overwhelming response from international buyers and visitors confirms that there is a strong global appetite for authentic, handcrafted products that carry cultural significance and tell a meaningful story.</p>
    `,
    image: "/blog.jpg",
    author: "Sala Global Team",
    date: "December 5, 2025",
    category: "Events",
    readTime: "5 min read"
  },
  {
    id: "2",
    title: "Creating Masterpieces: The Magic of Gem-Dusted Images in Art and Craft",
    excerpt: "Introduction: Gem-dusted art is a captivating form of creative expression that fuses the elegance of gemstones with artistic vision. This blog explores the intricate process and beauty of this unique art form.",
    content: `
      <p>Gem-dusted art represents a fascinating intersection of traditional artistry and precious materials. This unique form of creative expression has been captivating audiences worldwide, combining the natural beauty of gemstones with skilled artistic techniques.</p>
      
      <h2>The Art of Gem Dusting</h2>
      <p>The process of creating gem-dusted images requires exceptional skill, patience, and an eye for detail. Artists carefully select gemstones based on their color, clarity, and size, then meticulously place them to create stunning visual effects that catch and reflect light in mesmerizing ways.</p>
      
      <h2>Traditional Techniques Meet Modern Innovation</h2>
      <p>While gem-dusting has ancient roots in Sri Lankan art traditions, contemporary artists are finding new ways to innovate within this medium. Modern tools and adhesives allow for more intricate designs, while traditional methods ensure the longevity and authenticity of each piece.</p>
      
      <h2>Cultural Significance</h2>
      <p>In Sri Lankan culture, gemstones have always held special significance. They're not just decorative elements but carry symbolic meanings and are believed to possess unique energies. When incorporated into art, these gems add layers of cultural and spiritual depth to the work.</p>
      
      <h2>The Creative Process</h2>
      <p>Creating a gem-dusted masterpiece begins with a vision. Artists sketch their designs, select appropriate gemstones, and then begin the meticulous process of placement. Each stone is carefully positioned to contribute to the overall composition, creating depth, texture, and visual interest.</p>
      
      <p>The result is truly breathtaking – artworks that shimmer with life, changing appearance as light moves across their surface, creating an ever-evolving visual experience for the viewer.</p>
    `,
    image: "/blog.jpg",
    author: "Art & Craft Team",
    date: "November 28, 2025",
    category: "Craftsmanship",
    readTime: "7 min read"
  },
  {
    id: "3",
    title: "LAKSALA: Preserving Sri Lankan Heritage Through Handicrafts",
    excerpt: "History of Laksala Sri Lanka Handicrafts Board was established on the 17th of March 1965, with a mission to preserve and promote traditional Sri Lankan crafts.",
    content: `
      <p>The Laksala Sri Lanka Handicrafts Board stands as a testament to the nation's commitment to preserving its rich cultural heritage. Since its establishment on March 17, 1965, Laksala has been at the forefront of promoting and supporting traditional Sri Lankan handicrafts.</p>
      
      <h2>A Legacy of Excellence</h2>
      <p>For nearly six decades, Laksala has served as the premier institution for Sri Lankan handicrafts. The organization has played a crucial role in maintaining the high standards of craftsmanship that have made Sri Lankan products renowned worldwide.</p>
      
      <h2>Supporting Artisan Communities</h2>
      <p>One of Laksala's primary missions is to support local artisan communities across Sri Lanka. By providing market access, training, and resources, the organization ensures that traditional crafts remain viable economic activities for communities throughout the island.</p>
      
      <h2>Quality Assurance</h2>
      <p>Laksala maintains strict quality standards for all products bearing its name. This commitment to excellence has helped establish Sri Lankan handicrafts as premium products in international markets, commanding respect and premium prices.</p>
      
      <h2>Cultural Preservation</h2>
      <p>Beyond commercial success, Laksala plays a vital role in cultural preservation. By keeping traditional crafts alive and relevant, the organization ensures that ancient techniques and artistic traditions are passed down to future generations.</p>
      
      <h2>Innovation Within Tradition</h2>
      <p>While respecting traditional methods, Laksala also encourages innovation. The organization supports artisans in developing new designs and adapting traditional crafts to contemporary tastes, ensuring their continued relevance in modern markets.</p>
      
      <p>Today, Laksala operates showrooms across Sri Lanka and maintains a strong presence in international markets, continuing its mission to showcase the best of Sri Lankan craftsmanship to the world.</p>
    `,
    image: "/blog.jpg",
    author: "Heritage Team",
    date: "November 20, 2025",
    category: "Heritage",
    readTime: "6 min read"
  }
];
