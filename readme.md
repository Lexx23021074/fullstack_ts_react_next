Завантажуємо зміни з вчительського репо:
git fetch upstream

Зливаємо їх зі своєю поточню гілкою
git merge upstream/main

якщо зміни вдбулись в гілці напр 01-ts-1 то зливаємо 
git merge upstream 01-ts-1

Як відправляти свої зміни до себе (origin)

Як підтримувати все в актуальному стані (Золоте правило):
Раз на кілька днів (або коли бачиш, що вчитель додав нове заняття), роби таку послідовність:

Перебуваючи в будь-якій гілці (найкраще — в main):

Bash
git fetch upstream
git pull upstream main
git push origin main

перевіряємо всі гілки і свої і на апстрімі
git branch -r
якщо на апстрім щось є а в тебе немає, напракла   upstream/HEAD -> upstream/01-ts-2
git checkout 02-ts-2   - це переключить тебе на цю гілку в апстрімі
git push -u origin 02-ts-2  - це затягне цю гілку з апструму тобі в репо
git switch 01-ts-1 - переключить на "товю" гілку
---
git checkout -b 02-ts-2 upstream/02-ts-2  переключить явно на гілку апстріма
git checkout -b 02-ts-2 origin/02-ts-2    переключить явно на гілку локально( якщо є видасть помилку, якщо нема зробить копію)
( якщо без -b тоді він просто переключить без створення)


Виконай одну команду — вона знайде всі гілки з upstream, яких ще немає у тебе, і створить їх локально:
git fetch upstream && git branch -r | grep 'upstream/' | grep -v 'HEAD' | while read remote; do git branch --track "${remote#upstream/}" "$remote" 2>/dev/null || true; done
