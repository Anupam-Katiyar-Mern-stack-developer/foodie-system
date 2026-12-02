import apiClient from "../../api/apiClient";

const getData = (response) => {
  return response?.data?.data ?? response?.data;
};

// =========================
// GET ALL FOODS
// HOME PAGE
// =========================

export const getFoodsService = async ({ page = 1, limit = 20 } = {}) => {
  const response = await apiClient.get("/foods", {
    params: {
      page,
      limit,
    },
  });

  return getData(response);
};

// =========================
// GET RESTAURANT FOODS
// RESTAURANT DETAILS
// =========================

export const getRestaurantFoodsService = async ({
  restaurantSlug,
  page = 1,
  limit = 20,
}) => {
  const response = await apiClient.get(`/restaurants/${restaurantSlug}/foods`, {
    params: {
      page,
      limit,
    },
  });

  return getData(response);
};

export const getFoodBySlugService = async (foodSlug) => {
  const response = await apiClient.get(`/foods/${foodSlug}`);

  return response?.data?.data ?? response?.data;
};

// =========================
// GRAPHQL FOOD SEARCH
// SEARCH PAGE
// =========================

export const searchFoodsGraphQLService =async({
  search,
  limit=10,
  offset =0,
  isVeg=null,
  minPrice=null,
  maxPrice=null,
})=>{
  const query = `
  query SearchFoods(
    $search: String!
    $limit: Int
    $offset: Int
    $isVeg: Boolean
    $minPrice: Float
    $maxPrice: Float
  ) {
    searchFoods(
      search: $search
      limit: $limit
      offset: $offset
      isVeg: $isVeg
      minPrice: $minPrice
      maxPrice: $maxPrice
    ) {
      id
      name
      slug
      price
      discountPrice
      image
      isVeg
    }
  }
`;
  
console.log("GRAPHQL SEARCH:", {
  search,
  limit,
  offset,
});
  const response =await apiClient.post("/graphql",{
    query,
    variables: {
      search,
      limit,
      offset,
      isVeg,
      minPrice,
      maxPrice,
    }
  });

  if(response.data?.errors?.length){
    throw new Error(response.data.errors[0].message);
  }

  return response.data?.data?.searchFoods ?? [];
}
