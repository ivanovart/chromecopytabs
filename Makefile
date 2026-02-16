EXTENSION_NAME = chromecopy
VERSION = $(shell python3 -c "import json; print(json.load(open('manifest.json'))['version'])")
ZIP_NAME = $(EXTENSION_NAME)-$(VERSION).zip

FILES = manifest.json background.js offscreen.html offscreen.js icon16.png icon48.png icon128.png

.PHONY: build clean

build: clean
	zip $(ZIP_NAME) $(FILES)
	@echo "Created $(ZIP_NAME)"

clean:
	rm -f $(EXTENSION_NAME)-*.zip
