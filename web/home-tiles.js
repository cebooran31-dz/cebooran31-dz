const HomeTiles = {
  giftCategory: {name:'idees-cadeaux', title:'Idées cadeaux', subs:[]},

  categoriesWithGifts(categories) {
    return categories.some(category=>category.name===this.giftCategory.name) ? categories : [...categories, this.giftCategory];
  },

  dominantCategories(config, categories) {
    const saved = config.homeTileDominance;
    const regular = categories.filter(category => category.name !== this.giftCategory.name);
    const featured = regular.find(category => category.name === 'Vaisselle')
      || (regular.length % 2 ? regular[0] : null);
    return {
      mobile: saved?.mobile ?? (config.homeTileLayouts?.mobile?.feature !== 'uniform' && featured ? [featured.name] : []),
      desktop: saved?.desktop ?? []
    };
  },

  apply(container, config, categories) {
    const {mobile, desktop} = this.dominantCategories(config, categories);
    container.style.setProperty('--tile-size', (config.categoryTileSize || 165) + 'px');
    container.style.setProperty('--collection-columns', Math.max(1, Math.min(categories.length, 3)));
    for (const tile of container.querySelectorAll('.category-tile')) {
      tile.classList.toggle('dominant-mobile', mobile.includes(tile.dataset.category));
      tile.classList.toggle('dominant-desktop', desktop.includes(tile.dataset.category));
    }
  },

  giftCover(products, ids = []) {
    return products.find(product => product.visible && product.img && ids.includes(product.id))?.img;
  },

  markup(categories, products, {escape, translate = value => value, link = () => '', allLink = '', giftProductIds = [], giftCoverImage, giftTitle}) {
    const href = url => url ? ' href="' + escape(url) + '"' : '';
    const tiles = categories.map(({name, title, image}, index) => {
      if (name === this.giftCategory.name) {
        const giftPhoto = giftCoverImage || this.giftCover(products,giftProductIds);
        return '<a class="category-tile gift-tile" data-category="' + name + '"' + href(link(name)) + '>' +
          '<div class="gift-tile-cover" aria-hidden="true">' +
          (giftPhoto ? '<img loading="lazy" decoding="async" src="' + escape(giftPhoto) + '" alt="">' : '') +
          '<div class="gift-paper gift-paper-left"></div><div class="gift-paper gift-paper-right"></div><div class="gift-bow"></div></div>' +
          '<span data-cebo-copy="giftTitle" data-cebo-keep-icon>' + escape(translate(giftTitle || title)) + '<i class="cebo-direction" aria-hidden="true">→</i></span></a>';
      }
      const photo = image || products.find(product => product.visible && product.cat === name)?.img || '/hero.jpg';
      const thumbnail = /^\/[a-zA-Z0-9._-]+\.jpg$/.test(photo) ? '/small-' + photo.slice(1, -4) + '.webp' : photo;
      return '<a class="category-tile" data-category="' + escape(name) + '" style="--tile-delay:' + index * 65 + 'ms"' + href(link(name)) + '>' +
        '<img loading="lazy" decoding="async" src="' + escape(thumbnail) + '" alt=""><span>' + escape(translate(title)) +
        '<i class="cebo-direction" aria-hidden="true">→</i></span></a>';
    }).join('');
    return tiles + '<a class="category-all" data-cebo-copy="allProductsLabel" data-cebo-keep-icon' + href(allLink) + '>' + escape(translate('Voir tous les produits')) +
      ' <span class="cebo-direction" aria-hidden="true">→</span></a>';
  }
};
