window.addEventListener('DOMContentLoaded', () => {
	const themeBtn = document.getElementById('theme-btn')
	const htmlElement = document.documentElement
	themeBtn.addEventListener('click', () => {
		if(localStorage.getItem('theme') === 'dark') {
			localStorage.setItem('theme', 'light')
			htmlElement.classList.remove('dark')
		} else {
			localStorage.setItem('theme', 'dark')
			htmlElement.classList.add('dark')
		}
	})
})




git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/abdullokhmirzayev/game-store.git
git push -u origin main