from dotenv import dotenv_values

v = dotenv_values("1.env")

print("读取到的变量名：", list(v.keys()))
print("API_KEY length:", len(v.get("API_KEY", "") or ""))
print("API_KEY loaded:", bool(v.get("API_KEY")))

if v.get("API_KEY"):
    print("API_KEY preview:", v.get("API_KEY")[:6] + "****")
else:
    print("没有读取到 API_KEY")
    