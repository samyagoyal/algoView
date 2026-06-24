FROM gcc:12.2.0

WORKDIR /usr/src/app

# The runner will mount the user's code as main.cpp
# Compile and run
CMD ["sh", "-c", "g++ -O2 main.cpp -o main && ./main"]
