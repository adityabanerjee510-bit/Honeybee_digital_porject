from bs4 import BeautifulSoup
import requests
from urllib.parse import urljoin
import re
from app_main.database.database import local_session
from app_main.models.models import Listing
from rich.progress import track


base_url = "http://yellowpages.in/"

web = requests.get("http://yellowpages.in/categories",
                    timeout=15,
                    headers = {
                        "User-Agent" : "Mozilla/5.0 (Windows; U; Windows NT 5.1; en-US; rv:1.8.1) Gecko/20060930 BonEcho/2.0"
                    }
                )
soup = BeautifulSoup(web.content,"html.parser")
def contents(soup):
    new = soup.find("ul",class_="categoriesList")
    unadded_list=[]
    for i in new:
        for j in i.find_all("a",href = True):
            unadded_list.append(j)
    
    added_list = []
    for i in unadded_list:
        a = str(base_url + i["href"] )
        category = a.split("/")[-2]
        city = a.split("/")[-3]
        b ={
            "link":a,
            "category":category,
            "city":city
        }
        added_list.append(b)
    return added_list      

# parsed_list = contents(soup)

def business_1(data):

    with open("business_links.txt", "w", encoding="utf-8") as f:

        for item in track(data, description="Scraping categories..."):

            category_link = item["link"]
            category = item["category"]
            city = item["city"]

            new_web = requests.get(
                category_link,
                timeout=15,
                headers={
                    "User-Agent": "Mozilla/5.0"
                }
            )

            soup_1 = BeautifulSoup(new_web.content, "html.parser")

            links = soup_1.find_all("a", class_="eachPopularTitle")

            for business in links:

                business_url = urljoin(base_url, business["href"])
                business_name = business.get_text(strip=True)

                # Save everything
                f.write(
                    f"{business_url}|{business_name}|{category}|{city}\n"
                )

                print({
                    "url": business_url,
                    "business_name": business_name,
                    "category": category,
                    "city": city
                })
# business_1(parsed_list)


def collect_links():
    web = requests.get(
        "http://yellowpages.in/categories",
        timeout=15,
        headers={
            "User-Agent": "Mozilla/5.0 (Windows; U; Windows NT 5.1; en-US; rv:1.8.1) Gecko/20060930 BonEcho/2.0"
        }
    )

    soup = BeautifulSoup(web.content, "html.parser")

    parsed_list = contents(soup)

    business_1(parsed_list)


def get_links():

    with open("business_links.txt", "r", encoding="utf-8") as file:

        for line in file:

            url, business_name, category, city = line.strip().split("|")

            yield {
                "url": url,
                "business_name": business_name,
                "category": category,
                "city": city
            }
            
def scrape_all():
    db = local_session()
    count = 0

    for item in get_links():

        if count >= 1000:
            break

        url = item["url"]
        category = item["category"]
        city = item["city"]

        web_2 = requests.get(
            url,
            timeout=15,
            headers={
                "User-Agent": "Mozilla/5.0"
            }
        )

        soup_2 = BeautifulSoup(web_2.content, "html.parser")
        new_2 = soup_2.find("h1", id="MainContent_h1")
        business_name = new_2.get_text(strip=True) if new_2 else ""

        new_3 = soup_2.find("div", id="MainContent_divAdd")

        address = ""
        phones = []

        if new_3:
            old_address = new_3.get_text("\n", strip=True)
            parts = old_address.split("Telephone:")
            # Address
            address = ", ".join(
                line.strip()
                for line in parts[0].splitlines()
                if line.strip()
            )
            # Landline Numbers
            if len(parts) > 1:
                landlines = [
                    line.strip()
                    for line in parts[1].splitlines()
                    if line.strip()
                ]
                phones.extend(landlines)
        new_4 = soup_2.find("a", id="MainContent_aTel")

        if new_4:
            mobile = new_4.get_text(strip=True)
            if mobile:
                phones.insert(0, mobile)      # Mobile first
        phone = "/".join(dict.fromkeys(phones))   # Removes duplicates values

        listing = Listing(
            business_name=business_name,
            category=category,
            city=city,
            address=address,
            phone=phone,
            source="YellowPages"
        )
        
        count += 1

        db.add(listing)
        db.commit()
        db.refresh(listing)
    db.close()

# scrape_all()