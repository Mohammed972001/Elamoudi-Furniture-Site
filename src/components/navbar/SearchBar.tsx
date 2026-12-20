import { Search } from 'lucide-react';

// Hidden from 1024 to 1279px: the eight-item menu fills that width, and the box pushed the
// favourites button off screen. Below 640px the shop name takes its place: the box has no search
// behind it yet, and a phone header has no room for both.
const SearchBar = () => (
  <div className="hidden sm:block flex-1 min-w-0 max-w-xs lg:hidden xl:block xl:max-w-md mx-4 xl:mx-8">
    <div className="relative">
      <label htmlFor="search" className="sr-only text-black ">البحث عن المنتجات</label>
      <input
        type="search"
        id="search"
        placeholder="ابحث"
        className="w-full px-4 py-2 pr-10 text-sm text-black border border-gray-200 rounded-full focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none bg-white"
        aria-label="البحث عن المنتجات في الموقع"
     
      />
      <Search 
        className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"
        aria-hidden="true"
      />
    </div>
  </div>
);

export default SearchBar; 