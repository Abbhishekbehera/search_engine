def build_filters(category=None, max_price=None, brand=None):
    filters = {}

    if category:
        filters["category"] = category

    if brand:
        filters["brand"] = brand

    if max_price:
        filters["price"] = {"$lt": max_price}

    return filters