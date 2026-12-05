import sys, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro('/tmp/tts/kokoro.onnx', '/tmp/tts/voices.bin')
voice, speed, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
lines = [
 "Running a service business means buying from many suppliers, for many people, across many locations.",
 "Ordering takes time, supplies run low, and spending is hard to see. Your shops should focus on service, not purchasing.",
 "That's why I S N developed E Z Garage. One connected purchasing solution, without building and managing it yourself.",
 "It combines purchasing technology with I S N's sourcing and distribution, and real people for customer support and program management.",
 "We start by understanding how you buy today, then develop, implement and keep improving a program that fits.",
 "Simplify. Connect. Control. Optimize. Less time managing purchases. More time running your business.",
 "E Z Garage. Purchasing simplified. An I S N solution.",
]
for i, l in enumerate(lines):
    a, sr = k.create(l, voice=voice, speed=speed, lang='en-us')
    sf.write(f'{out}/{i}.wav', a, sr); print(i, round(len(a)/sr, 2))
