# 글 쓰는 방법

글 하나가 파일 하나입니다. `_posts` 폴더에 넣고 올리면 몇 분 안에 블로그에 나옵니다.
가장 최근 글이 첫 화면에 뜨고, 왼쪽 메뉴는 저절로 바뀝니다.

## 맥에서

**처음 한 번만**

1. [GitHub Desktop](https://desktop.github.com)과 [VS Code](https://code.visualstudio.com)를 설치합니다.
2. GitHub Desktop에서 `mortals` 저장소를 Clone 합니다.
3. 올리기 전에 맥에서 미리 보고 싶으면, [Homebrew](https://brew.sh)를 설치하고 터미널에서 `brew install ruby@3.3`을 실행합니다.

**글 쓸 때마다**

1. `new-post.command`를 더블클릭하고 제목과 카테고리를 고릅니다. 새 글이 VS Code에 열립니다.
2. 글을 쓰고 저장합니다.
3. `preview.command`를 더블클릭하면 실제 모습 그대로 브라우저에 뜹니다. 저장할 때마다 화면이 바뀝니다.
4. GitHub Desktop에서 Commit, Push를 누르면 올라갑니다.

## 핸드폰이나 다른 컴퓨터에서

**처음 한 번만:** [app.pagescms.org](https://app.pagescms.org)에 GitHub 계정으로 들어가서 `mortals` 저장소만 허용합니다.

**글 쓸 때마다**

1. app.pagescms.org에서 `mortals`를 열고 Posts에서 새 글을 만듭니다.
2. 제목, 날짜, 카테고리를 채우고 글을 씁니다. 사진은 편집기에서 바로 올립니다.
3. 저장하면 블로그에 올라갑니다. 아직 덜 쓴 글은 **Show on the blog**를 끄고 저장하세요.

Pages CMS가 안 될 때는 github.com에서 `_posts` 폴더를 열고 Add file을 눌러도 됩니다.
파일 이름은 `2027-01-15-my-title.md`처럼 날짜와 영어 제목으로 짓고, `post-template.md`의 내용을 붙여 넣어 시작합니다.

## 예약과 비공개

- **예약:** 날짜를 미래로 적고 올리면 그날 한국 시간 0시가 조금 지나 블로그에 나옵니다. GitHub 사정에 따라 늦어질 수 있습니다.
- **비공개:** 편집기에서 **Show on the blog**를 끄거나, 글 맨 위에 `published: false`를 적습니다.
- 저장소가 공개라서 예약한 글과 비공개 글도 GitHub에서는 누구나 볼 수 있습니다. 정말 숨길 글은 올리지 마세요.
- 60일 동안 아무것도 올리지 않으면 GitHub가 예약 기능을 끌 수 있습니다. 저장소의 Actions에서 **Scheduled posts**를 열고 Enable workflow를 누르면 다시 켜집니다. 평소에 글을 올리는 것은 영향을 받지 않습니다.

## Colab 실험 넣기

1. Colab에서 그래프를 그림으로 저장하거나 스크린샷을 찍습니다.
2. 그림을 `images` 폴더에 넣습니다. 핸드폰에서는 편집기에서 바로 올리면 됩니다.
3. 글에 아래처럼 적습니다. 그림 바로 다음 줄의 기울임 글이 설명으로 바뀝니다.

```markdown
![What the picture shows](/images/file-name.png)
*Caption. Source: [Name](https://example.com)*
```

글 맨 위의 `colab:`에 노트북 링크를 넣으면 글 끝에 "Open the experiment in Colab"이 생깁니다.
Colab에서 공유를 "링크가 있는 모든 사용자"로 바꿔야 다른 사람도 열 수 있습니다.

**직접 찍은 사진을 올릴 때:** 사진 파일에는 찍은 위치가 들어 있을 수 있고, 공개 저장소에 올리면 누구나 볼 수 있습니다.
아이폰에서는 사진을 고르는 화면의 **옵션**에서 **위치**를 끄고 올리세요. 스크린샷에는 위치가 없습니다.

## 자주 쓰는 표기

| 모양 | 쓰는 법 |
|---|---|
| 소제목 | `## Heading` |
| 굵게, 기울임 | `**bold**`, `*italic*` |
| 링크 | `[text](https://example.com)` |
| 인용 | `> Quoted passage` |
| 각주 | 문장 뒤에 `[^1]`, 글 끝에 `[^1]: Source` |
| 수식 | `$$e^{-x}$$` |

표와 나머지 예시는 `post-template.md`에 있습니다.

## 바꾸고 싶을 때

| 바꿀 것 | 파일 |
|---|---|
| 소개 글 | `about.md`에서 두 번째 `---` 아래 |
| 부제 | `_config.yml`의 `description` |
| 로고 아래 문장 | `_config.yml`의 `statement` |
| 카테고리 | `_data/categories.yml`과 `.pages.yml` 두 곳 |
| 색, 글자 크기 | `assets/site.css` |
