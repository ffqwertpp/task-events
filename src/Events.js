export function createButton() {
    const button = document.createElement('button');
    button.textContent = 'Удали меня';

    button.addEventListener('click', () => {
        button.remove();
    });

    document.body.append(button);
}

export function createArrList(arr) {
    const ul = document.createElement('ul');

    arr.forEach((itemText) => {
        const li = document.createElement('li');
        li.textContent = itemText;

        const setTitle = () => {
            li.setAttribute('title', li.textContent);
        };

        li.addEventListener('mouseenter', setTitle);
        li.addEventListener('mouseover', setTitle);

        ul.append(li);
    });

    document.body.append(ul);
}

export function createLink() {
    const link = document.createElement('a');
    link.href = 'https://tensor.ru/';
    link.textContent = 'tensor';

    link.addEventListener(
        'click',
        (event) => {
            event.preventDefault();
            link.textContent = `${link.textContent} ${link.href}`;
        },
        { once: true },
    );

    document.body.append(link);
}

export function createList() {
    const ul = document.createElement('ul');
    const firstLi = document.createElement('li');
    firstLi.textContent = 'Пункт';
    ul.append(firstLi);

    const button = document.createElement('button');
    button.textContent = 'Добавить пункт';

    ul.addEventListener('click', (event) => {
        const targetLi = event.target.closest('li');
        if (targetLi && ul.contains(targetLi)) {
            targetLi.textContent = `${targetLi.textContent}!`;
        }
    });

    button.addEventListener('click', () => {
        const newLi = document.createElement('li');
        newLi.textContent = 'Пункт';
        ul.append(newLi);
    });

    document.body.append(ul, button);
}
