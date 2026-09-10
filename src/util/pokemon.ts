export function getIdFromUrl(url: string) {
  if (!url) {
    return '';
  }
  const parts = url.split('/');
  return Number(parts[parts.length - 2]);
}

export function getPokemonImage(id: number | string) {
  if (typeof id === 'string') {
    id = getIdFromUrl(id);
  }
  if (!id) {
    return '';
  }

  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function upperFirst(name: string) {
  return name[0].toUpperCase() + name.slice(1);
}

export function formatStatName(name: string, allToUpper?: boolean) {
  const arr = name.split('-');

  // 有连字符
  if (arr.length > 1) {
    // 全部大写
    if (allToUpper) {
      return arr
        .map((word, index) =>
          index !== arr.length - 1 ? word.slice(0, 2).toUpperCase() + '.' : word.toUpperCase(),
        )
        .join(' ');
    }
    // 首字母大写
    return arr
      .map((word, index) =>
        index !== arr.length - 1 ? upperFirst(word.slice(0, 2)) + '.' : upperFirst(word),
      )
      .join(' ');
  }
  // 没有连字符且allToUpper，则全部大写
  if (allToUpper) {
    return arr[0].toUpperCase();
  }
  // 没有连字符且!allToUpper，则首字母大写
  return upperFirst(arr[0]);
}

export function throttle(fn: (...args: unknown[]) => unknown, delay: number = 50) {
  let lastCall = 0;
  return (...args: unknown[]) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      // either set noImplicitThis in tsconfig.json
      // or use @ts-expect-error
      // @ts-expect-error this is runtime binding
      fn.apply(this, args);
    }
  };
}

export const getAssetURL = (name: string) => {
  return new URL(`../assets/pokemon/type-icons/${name}.png`, import.meta.url).href;
};
