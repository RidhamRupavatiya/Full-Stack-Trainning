import random
import time

def fibonacci(n):
    if n == 1:
        return 1
    elif n == 2:
        return 1
    else:
        return fibonacci(n-1) + fibonacci(n-2)


def random_stock_price():
    return random.randint(1000, 5000)


def timer():
    wallet = 500000
    stock = 0
    initial_share_price = 2500
    onelot = 10

    wallet -= onelot * initial_share_price
    stock += onelot
    print(f"Buying stock at Price: {initial_share_price}")
    print(f"Wallet Amount: {wallet}")
    print(f"Total Stock : {stock}")
    print()

    i = 0
    while wallet > 0:
        random_price = random_stock_price()
        if random_price < initial_share_price:
            i+=1
            n = fibonacci(i)
            print(n)
            total_buy_price = n * random_price * onelot
            if total_buy_price < wallet and wallet != 0:
                stock += onelot * n
                wallet -= total_buy_price
                print(f"Buying stock at Price: {random_price}")
                print(f"Total Stock : {stock}")
                print(f"Wallet Amount: {wallet}")
                print()

        elif random_price > initial_share_price:
            if stock != 0:
                wallet += stock * random_price
                print(f"Total : {stock} share sell at Price: {random_price}")
                print(f"Wallet Amount: {wallet}")
                stock -= stock
                print()
                i = 0

        time.sleep(5)

timer()