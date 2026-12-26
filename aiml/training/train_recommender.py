from pathlib import Path
import joblib
import pandas as pd 
from sklearn.metrics.pairwise import cosine_similarity


data_path =Path("aiml/data/raw/sample_orders.csv")
artifacts_dir = Path("aiml/artifacts")
artifacts_dir.mkdir(parents=True,exist_ok=True)
output_path =artifacts_dir / "recommender_v1.joblib"

df =pd.read_csv(data_path)

df= df.dropna(subset=["user_id","dish","qty"]).copy()
df["user_id"] =df["user_id"].astype(str).str.strip()
df["qty"] =pd.to_numeric(df["qty"], errors="coerce").fillna(0)
df= df[df["qty"] > 0]

user_dish_matrix =df.pivot_table(
    index="user_id",
    columns="dish",
    values="qty",
    aggfunc="sum",
    fill_value=0,
)

similarity_matrix =cosine_similarity(user_dish_matrix)
user_similarity_df = pd.DataFrame(
    similarity_matrix,
    index=user_dish_matrix.index,
    columns=user_dish_matrix.index,
)

popular_dishes =(
    user_dish_matrix.sum(axis=0)
    .sort_values(ascending=False)
    .index.to_list()
)

bundle ={
    "version":"v1",
    "user_dish_matrix":user_dish_matrix,
    "user_similarity_df":user_similarity_df,
    "popular_dishes":popular_dishes,
}

joblib.dump(bundle,output_path)
print(f"Saved {output_path}")
print(f"Users: {len(user_dish_matrix)}, Dishes: {len(user_dish_matrix.columns)}")