import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { assets } from '../../assets/frontend_assets/assets'
import Title from '../Components/Title'
import ProductItem from '../Components/ProductItem'
function Collections() {
  const {products,search,showSearch} = useContext(ShopContext)
  const [showFilter,setShowFilter] = useState(false)
  const [filterProduts,setFilterProducts] = useState([])
  const [category,setCategory] = useState([])
  const [subCategory,setSubCategory] = useState([])
  const [sortType,setSortType] = useState('revalent')
  const toggleCategory = (e) =>{
    if(category.includes(e.target.value)){
      setCategory(prev => prev.filter(item =>item !== e.target.value))
    }
    else{
      setCategory(prev => [...prev,e.target.value])
    }
  }
  const toogleSubCategory = (e) =>{
    if(subCategory.includes(e.target.value)){
      setSubCategory(prev => prev.filter(item =>item !== e.target.value))
    }
    
    else{
    setSubCategory(prev => [...prev,e.target.value])
    }
  }
  const applyFilter = () =>{
    let productCopy = products.slice()
    if(showSearch && search){
    productCopy = productCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }
    if(category.length>0){
      productCopy = productCopy.filter(item => category.includes(item.category)) 
    }
     if(subCategory.length>0){
      productCopy = productCopy.filter(item =>
        subCategory.includes(item.subCategory)
      ) 
    }
    setFilterProducts(productCopy)
  }
  const sortProducts = () =>{
    let fpCopy = filterProduts.slice()
    switch(sortType){
      case 'low-high':
        setFilterProducts(fpCopy.sort((a,b)=>(a.price-b.price)))
        break;
        case 'high-low':
          setFilterProducts(fpCopy.sort((a,b) => (b.price-a.price)))
          break;
          default:
            applyFilter()
            break;
    }
    
  }
  // useEffect(() =>{
  // setFilterProducts(products)
  // },[])
  useEffect(() =>{
  applyFilter()
  },[category,subCategory,search,showSearch,products])
  useEffect(() =>{
  sortProducts()
  },[sortType])
  return (
    <div className='collection'>
      {/* filter options */}
      <div className='collection-left'>
        <p onClick={() => setShowFilter(!showFilter)} className='collection-p'>Filters
       <img src= {assets.dropdown_icon} alt=""
       className={`collection-img ${showFilter ? 'rotate':''}`}
       
       />
        </p>
        {/* category filters */}
        <div className= {`${showFilter ? '':'hidden'} collection-1`}>
        <p className='collection-2'>CATEGORY</p>
         <div className="form-check">
  <input className="form-check-input" type="checkbox" value= {'Men'} id="checkDefault" onChange={toggleCategory}/>
  <label className="form-check-label" for="checkDefault">
    Men
  </label>
</div>
<div className="form-check">
  <input className="form-check-input" type="checkbox" value= {'Women'}id="checkChecked" onChange={toggleCategory}/>
  <label className="form-check-label" for="checkChecked">
    Women
  </label>
</div>
<div className="form-check">
  <input className="form-check-input" type="checkbox" value= {'Kids'}id="kids"onChange={toggleCategory} />
  <label className="form-check-label" for="kids">
    Kids
  </label>
</div>
        </div>
        {/* sub category */}
        <div className='collection-3'>
        <div className= {`${showFilter ? '':'hidden'} collection-1`}>
        <p className='collection-2'>Type</p>
         <div className="form-check">
  <input className="form-check-input" type="checkbox" value= {'Topwear'} id="Topwear"onChange={toogleSubCategory}/>
  <label className="form-check-label" for="Topwear">
    Topwear
  </label>
</div>
<div className="form-check">
  <input className="form-check-input" type="checkbox" value= {'Bottomwear'}id="Bottomwear"onChange={toogleSubCategory} />
  <label className="form-check-label" for="BottomWear">
    BottomWear
  </label>
</div>
<div className="form-check">
  <input className="form-check-input" type="checkbox" value= {'Winterwear'}id="Winterwear" onChange={toogleSubCategory}/>
  <label className="form-check-label" for="BottomWear">
    Winterwear
  </label>
</div>

        </div>
        </div>
      </div>
      {/* right side part */}
      <div className='collection-4' >
        <div className='collection-right'>
          <Title text1={'ALL'} text2={'COLLECTIONS'}/>
          {/* product sort */}
          <select onChange={(e) => setSortType(e.target.value)} className='collection-select' >
            <option value="revalent">Sort by :Revalent</option>
            <option value="low-high">Sort by :Low to Hight</option>
            <option value="high-low">Sort by:High to Low</option>
          </select>
        </div>
        {/* map products */}
        <div className='collection-middle'>
        {
          filterProduts.map((item,index) =>(
            <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image}  />
          ))
        }
        </div>
      </div>
    </div>
  )
}

export default Collections
